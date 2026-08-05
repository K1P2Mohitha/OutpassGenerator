import { db, isFirebaseConnected } from '../firebase';
import { collection, addDoc, getDocs, doc, updateDoc, query, where, orderBy } from 'firebase/firestore';

const STORAGE_KEY = 'svce_outpass_store_v1';

// Initial realistic seed data for SVCE Hostel
const INITIAL_SEED_OUTPASSES = [
  {
    id: 'OP-SVCE-2026-001',
    studentName: 'Ananya R',
    rollNumber: '2021CS0142',
    department: 'Computer Science & Engineering',
    year: 'III Year',
    hostelBlock: 'Girls Hostel - Block B',
    roomNumber: 'B-304',
    parentName: 'Mr. K. Ramesh',
    parentPhone: '+91 98401 23456',
    outpassType: 'WEEKEND_LOCAL', // WEEKEND_LOCAL | HOME_OUTPASS | EMERGENCY | SPECIAL
    reason: 'Buying course textbooks & project stationery at Tambaram',
    destination: 'Tambaram Main Market, Chennai',
    departureTime: '2026-08-08T09:30', // Saturday 9:30 AM
    expectedReturnTime: '2026-08-08T12:45',
    status: 'APPROVED', // PENDING_PARENT_VERIFICATION | PENDING_WARDEN | APPROVED | REJECTED | OUT_OF_HOSTEL | RETURNED
    parentVerified: true,
    parentCallNotes: 'Spoke to father Mr. Ramesh at 9:15 AM. Confirmed permission.',
    wardenRemarks: 'Approved for 9:30 AM to 12:45 PM window. Return before 1:00 PM.',
    wardenName: 'Mrs. K. Savitha (Warden Block B)',
    createdDate: '2026-08-08T09:00:00',
    actualExitTime: null,
    actualEntryTime: null,
    securityExitMarkedBy: null,
    securityEntryMarkedBy: null,
    isLateReturn: false,
    qrPayload: 'OP-SVCE-2026-001|2021CS0142|Ananya R|B-304|APPROVED'
  },
  {
    id: 'OP-SVCE-2026-002',
    studentName: 'Deepika M',
    rollNumber: '2022IT0054',
    department: 'Information Technology',
    year: 'II Year',
    hostelBlock: 'Girls Hostel - Block B',
    roomNumber: 'B-208',
    parentName: 'Mrs. S. Meenakshi',
    parentPhone: '+91 94442 87654',
    outpassType: 'HOME_OUTPASS',
    reason: 'Going home for cousin sister wedding ceremony',
    destination: 'Coimbatore, TN',
    departureTime: '2026-08-07T16:00',
    expectedReturnTime: '2026-08-09T17:00', // Sunday 5:00 PM
    status: 'PENDING_PARENT_VERIFICATION',
    parentVerified: false,
    parentCallNotes: '',
    wardenRemarks: '',
    wardenName: '',
    createdDate: '2026-08-06T10:15:00',
    actualExitTime: null,
    actualEntryTime: null,
    securityExitMarkedBy: null,
    securityEntryMarkedBy: null,
    isLateReturn: false,
    qrPayload: 'OP-SVCE-2026-002|2022IT0054|Deepika M|B-208|PENDING_PARENT_VERIFICATION'
  },
  {
    id: 'OP-SVCE-2026-003',
    studentName: 'Kavin S',
    rollNumber: '2021EC0089',
    department: 'Electronics & Communication',
    year: 'III Year',
    hostelBlock: 'Boys Hostel - Block A',
    roomNumber: 'A-112',
    parentName: 'Mr. V. Sundaram',
    parentPhone: '+91 97908 11223',
    outpassType: 'WEEKEND_LOCAL',
    reason: 'Medical checkup at Sriperumbudur Health Center',
    destination: 'Sriperumbudur Town',
    departureTime: '2026-08-02T10:00',
    expectedReturnTime: '2026-08-02T12:30',
    status: 'RETURNED',
    parentVerified: true,
    parentCallNotes: 'Father verified at 9:45 AM',
    wardenRemarks: 'Take prescription receipt',
    wardenName: 'Dr. N. Parthiban (Warden Block A)',
    createdDate: '2026-08-02T09:10:00',
    actualExitTime: '2026-08-02T10:05:00',
    actualEntryTime: '2026-08-02T12:20:00',
    securityExitMarkedBy: 'Security Guard Rajan',
    securityEntryMarkedBy: 'Security Guard Rajan',
    isLateReturn: false,
    qrPayload: 'OP-SVCE-2026-003|2021EC0089|Kavin S|A-112|RETURNED'
  }
];

// Helper: SVCE Outpass Rule Validation
export const validateSvceTimingRules = (outpassType, departureDateTimeStr, returnDateTimeStr) => {
  const warnings = [];
  const errors = [];

  if (!departureDateTimeStr || !returnDateTimeStr) {
    return { isValid: false, errors: ['Departure and Return dates are required.'], warnings: [] };
  }

  const depDate = new Date(departureDateTimeStr);
  const retDate = new Date(returnDateTimeStr);

  if (retDate <= depDate) {
    errors.push('Return time must be after Departure time.');
  }

  const depHour = depDate.getHours();
  const depDay = depDate.getDay(); // 0 = Sunday, 6 = Saturday
  const retHour = retDate.getHours();
  const retMinutes = retDate.getMinutes();
  const retDay = retDate.getDay();

  // Weekend Local Outpass Rules: Saturdays & Sundays between 9:00 AM and 1:00 PM
  if (outpassType === 'WEEKEND_LOCAL') {
    const isWeekend = depDay === 0 || depDay === 6;
    if (!isWeekend) {
      warnings.push('Weekend local outpasses are intended for Saturdays & Sundays.');
    }

    if (depHour < 9) {
      errors.push('Weekend local outpasses are issued starting from 9:00 AM only.');
    }

    if (depHour >= 13) {
      errors.push('Weekend local outpass issuing closes at 1:00 PM. No outpasses allowed after 1:00 PM.');
    }

    if (retHour > 13 || (retHour === 13 && retMinutes > 0)) {
      warnings.push('Local weekend outpass return is expected before 1:00 PM.');
    }
  }

  // Sunday Home Outpass Rules: Going home allowed until 5 PM
  if (outpassType === 'HOME_OUTPASS' && depDay === 0) {
    if (depHour >= 17) {
      warnings.push('Sunday home departure after 5:00 PM requires special Warden override approval.');
    }
  }

  // Strict Hostel Entry Curfew Rule: 6:00 PM
  const isReturnTimeLate = retHour >= 18;
  if (isReturnTimeLate) {
    warnings.push('CRITICAL HOSTEL RULE: Return time is past 6:00 PM. Hostel gate entry closes at 6:00 PM! Late return flag will be reported to Warden.');
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings
  };
};

// Local storage management
const getLocalStore = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_SEED_OUTPASSES));
    return INITIAL_SEED_OUTPASSES;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_SEED_OUTPASSES));
    return INITIAL_SEED_OUTPASSES;
  }
};

const saveLocalStore = (items) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
};

// Public Service API
export const outpassService = {
  async getAllOutpasses() {
    if (isFirebaseConnected) {
      try {
        const q = query(collection(db, 'outpasses'), orderBy('createdDate', 'desc'));
        const querySnapshot = await getDocs(q);
        const list = [];
        querySnapshot.forEach((doc) => {
          list.push({ id: doc.id, ...doc.data() });
        });
        if (list.length > 0) return list;
      } catch (e) {
        console.warn('Firestore fetch failed, falling back to local store:', e);
      }
    }
    return getLocalStore();
  },

  async getOutpassesByRollNumber(rollNumber) {
    const all = await this.getAllOutpasses();
    return all.filter(op => op.rollNumber?.toLowerCase() === rollNumber?.toLowerCase());
  },

  async createOutpass(outpassData) {
    const newId = `OP-SVCE-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;
    const record = {
      id: newId,
      ...outpassData,
      status: 'PENDING_PARENT_VERIFICATION',
      parentVerified: false,
      parentCallNotes: '',
      wardenRemarks: '',
      wardenName: '',
      createdDate: new Date().toISOString(),
      actualExitTime: null,
      actualEntryTime: null,
      securityExitMarkedBy: null,
      securityEntryMarkedBy: null,
      isLateReturn: false,
      qrPayload: `${newId}|${outpassData.rollNumber}|${outpassData.studentName}|${outpassData.roomNumber}|PENDING`
    };

    if (isFirebaseConnected) {
      try {
        const docRef = await addDoc(collection(db, 'outpasses'), record);
        record.id = docRef.id;
      } catch (e) {
        console.warn('Firestore create failed, saving to local store:', e);
      }
    }

    const items = getLocalStore();
    items.unshift(record);
    saveLocalStore(items);
    return record;
  },

  async recordParentCall(id, parentVerified, notes, wardenName) {
    const items = getLocalStore();
    const index = items.findIndex(op => op.id === id);
    if (index !== -1) {
      items[index].parentVerified = parentVerified;
      items[index].parentCallNotes = notes;
      items[index].wardenName = wardenName;
      if (parentVerified) {
        items[index].status = 'PENDING_WARDEN';
      } else {
        items[index].status = 'REJECTED';
        items[index].wardenRemarks = 'Rejected due to unverified parent consent / parent refusal.';
      }
      items[index].qrPayload = `${items[index].id}|${items[index].rollNumber}|${items[index].studentName}|${items[index].roomNumber}|${items[index].status}`;
      saveLocalStore(items);

      if (isFirebaseConnected) {
        try {
          const ref = doc(db, 'outpasses', id);
          await updateDoc(ref, items[index]);
        } catch (e) {
          console.warn('Firestore update failed:', e);
        }
      }
      return items[index];
    }
    return null;
  },

  async updateOutpassStatus(id, newStatus, wardenRemarks, wardenName) {
    const items = getLocalStore();
    const index = items.findIndex(op => op.id === id);
    if (index !== -1) {
      items[index].status = newStatus;
      if (wardenRemarks) items[index].wardenRemarks = wardenRemarks;
      if (wardenName) items[index].wardenName = wardenName;
      items[index].qrPayload = `${items[index].id}|${items[index].rollNumber}|${items[index].studentName}|${items[index].roomNumber}|${newStatus}`;
      saveLocalStore(items);

      if (isFirebaseConnected) {
        try {
          const ref = doc(db, 'outpasses', id);
          await updateDoc(ref, items[index]);
        } catch (e) {
          console.warn('Firestore status update failed:', e);
        }
      }
      return items[index];
    }
    return null;
  },

  async markGateDeparture(id, securityOfficerName) {
    const items = getLocalStore();
    const index = items.findIndex(op => op.id === id);
    if (index !== -1) {
      const now = new Date().toISOString();
      items[index].status = 'OUT_OF_HOSTEL';
      items[index].actualExitTime = now;
      items[index].securityExitMarkedBy = securityOfficerName || 'Gate Security Guard';
      items[index].qrPayload = `${items[index].id}|${items[index].rollNumber}|${items[index].studentName}|${items[index].roomNumber}|OUT_OF_HOSTEL`;
      saveLocalStore(items);
      return items[index];
    }
    return null;
  },

  async markGateArrival(id, securityOfficerName) {
    const items = getLocalStore();
    const index = items.findIndex(op => op.id === id);
    if (index !== -1) {
      const now = new Date();
      const nowIso = now.toISOString();
      const returnHour = now.getHours();
      
      // If returned after 6 PM (18:00), flag as late return
      const isLate = returnHour >= 18;

      items[index].status = 'RETURNED';
      items[index].actualEntryTime = nowIso;
      items[index].securityEntryMarkedBy = securityOfficerName || 'Gate Security Guard';
      items[index].isLateReturn = isLate;
      items[index].qrPayload = `${items[index].id}|${items[index].rollNumber}|${items[index].studentName}|${items[index].roomNumber}|RETURNED`;
      saveLocalStore(items);
      return items[index];
    }
    return null;
  }
};
