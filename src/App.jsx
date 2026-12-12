import React, { useState, useMemo } from 'react';
import {
  Menu,
  MoreVertical,
  Search,
  Trash2,
  RefreshCw,
  Calendar as CalendarIcon,
  Briefcase,
  Scale,
  ClipboardList,
  FileText,
  Globe,
  Plus,
  Send,
  Copy,
  Check,
  X,
  Phone,
  ChevronLeft,
  ShieldCheck,
  CreditCard,
  Settings,
  ExternalLink,
  Printer,
  CheckCircle2,
  Lock,
  User,
  Home,
  BookOpen,
  Building2,
  Upload,
  FileCheck2,
  Gavel,
  Sparkles
} from 'lucide-react';

const INITIAL_CASES = [
  {
    id: 'c1',
    cnr: 'KAMY010045212025',
    caseType: 'O.S.',
    caseNumber: 'O.S. 245/2025',
    courtLevel: 'DISTRICT COURT',
    state: 'Karnataka',
    district: 'MYSURU',
    courtName: 'PRL. SENIOR CIVIL JUDGE AND CJM, MYSURU',
    petitioner: 'Rameshchandra Gowda',
    respondent: 'Suresh Kumar & Ors.',
    stage: 'Plaintiff Evidence (PW-1)',
    todaysProceeding: 'PW-1 partly examined. Further chief adjourned.',
    nextHearingDate: '2026-12-12',
    status: 'Pending',
    clientName: 'Rameshchandra Gowda',
    clientPhone: '9845012345',
    act: 'Code of Civil Procedure, 1908'
  },
  {
    id: 'c2',
    cnr: 'KAMY020089122024',
    caseType: 'C.C.',
    caseNumber: 'C.C. 1108/2024',
    courtLevel: 'DISTRICT COURT',
    state: 'Karnataka',
    district: 'MYSURU',
    courtName: 'II ADDL. CIVIL JUDGE AND JMFC, MYSURU',
    petitioner: 'Maheshwari Enterprises',
    respondent: 'Kiran Shetty',
    stage: 'Cross Examination of PW-1',
    todaysProceeding: 'Accused present. Time prayed for cross of PW-1.',
    nextHearingDate: '2026-12-12',
    status: 'Pending',
    clientName: 'Mohan Rao',
    clientPhone: '9900112233',
    act: 'Negotiable Instruments Act, 1881 (Sec 138)'
  },
  {
    id: 'c3',
    cnr: 'KAHC010451202025',
    caseType: 'W.P.',
    caseNumber: 'W.P. 14892/2025',
    courtLevel: 'HIGH COURT',
    state: 'Karnataka',
    district: 'BENGALURU',
    courtName: 'HIGH COURT OF KARNATAKA, BENGALURU',
    petitioner: 'Mysuru Heritage Builders Pvt Ltd',
    respondent: 'State of Karnataka & MUDA',
    stage: 'Interim Stay / Notice',
    todaysProceeding: 'Emergent notice ordered. Interim stay extended.',
    nextHearingDate: '2026-12-14',
    status: 'Pending',
    clientName: 'Vikram Hegde',
    clientPhone: '9845122334',
    act: 'Articles 226 & 227 of Constitution'
  },
  {
    id: 'c4',
    cnr: 'KAMY010033102022',
    caseType: 'O.S.',
    caseNumber: 'O.S. 812/2022',
    courtLevel: 'DISTRICT COURT',
    state: 'Karnataka',
    district: 'MYSURU',
    courtName: 'III ADDL. SENIOR CIVIL JUDGE, MYSURU',
    petitioner: 'Lakshmi Devi',
    respondent: 'Shankarappa',
    stage: 'Disposed - Decreed',
    todaysProceeding: 'Suit decreed with costs.',
    nextHearingDate: '',
    status: 'Disposed',
    clientName: 'Lakshmi Devi',
    clientPhone: '9611234567',
    act: 'Specific Relief Act, 1963'
  },
  {
    id: 'c5',
    cnr: 'KAMY010064222026',
    caseType: 'R.A.',
    caseNumber: 'R.A. 45/2026',
    courtLevel: 'DISTRICT COURT',
    state: 'Karnataka',
    district: 'MYSURU',
    courtName: 'I ADDL. DISTRICT JUDGE, MYSURU',
    petitioner: 'Siddaraju K.',
    respondent: 'Chikkanna',
    stage: 'Awaiting LCR Records',
    todaysProceeding: 'LCR awaited from trial court.',
    nextHearingDate: 'DATE_NOT_GIVEN',
    status: 'Pending',
    clientName: 'Siddaraju K.',
    clientPhone: '9980456123',
    act: 'Section 96 CPC'
  }
];

const CPC_PROVISIONS = [
  { code: 'Sec. 148 CPC', title: 'Enlargement of Time', relief: 'enlarge time fixed or granted by the Court for doing an act prescribed or allowed by the Code' },
  { code: 'Sec. 151 CPC', title: 'Inherent Powers of Court', relief: 'pass necessary orders under inherent powers to secure the ends of justice and prevent abuse of process' },
  { code: 'Order I Rule 10(2) CPC', title: 'Striking Out / Adding Parties', relief: 'implead/add or strike out the proposed party as a necessary/proper party to the proceeding' },
  { code: 'Order VI Rule 17 CPC', title: 'Amendment of Pleadings', relief: 'permit amendment of the pleading as set out in the annexed schedule' },
  { code: 'Order VII Rule 11 CPC', title: 'Rejection of Plaint', relief: 'reject the plaint under Order VII Rule 11 CPC' },
  { code: 'Order VIII Rule 1A(3) CPC', title: 'Production of Documents', relief: 'grant leave to produce additional documents on record' },
  { code: 'Order IX Rule 7 CPC', title: 'Setting Aside Ex-Parte Order', relief: 'set aside the order placing the applicant ex-parte and permit participation' },
  { code: 'Order IX Rule 9 / 13 CPC', title: 'Restoration / Setting Aside Ex-Parte Decree', relief: 'restore the suit/petition or set aside the ex-parte decree passed against the applicant' },
  { code: 'Order XVI Rule 1 CPC', title: 'Summoning Witnesses', relief: 'issue witness summons to the cited witness(es) to give evidence / produce records' },
  { code: 'Order XVIII Rule 17 CPC', title: 'Recall Witness for Examination', relief: 'recall the witness for further examination-in-chief / cross-examination' },
  { code: 'Order XXVI Rule 9 CPC', title: 'Local Investigation / Commissioner', relief: 'appoint a Court Commissioner / Surveyor for local inspection and report' },
  { code: 'Order XXXVIII Rule 5 CPC', title: 'Attachment Before Judgment', relief: 'direct attachment before judgment of the schedule property / furnishing of security' },
  { code: 'Order XXXIX Rules 1 & 2 CPC', title: 'Temporary Injunction', relief: 'grant an ad-interim order of Temporary Injunction pending disposal of the suit' },
  { code: 'Order XXXIX Rule 2A CPC', title: 'Disobedience / Breach of Injunction', relief: 'initiate proceedings and pass orders for disobedience/breach of the injunction order' },
  { code: 'Order XLI Rule 5 CPC', title: 'Stay of Execution Pending Appeal', relief: 'stay execution and operation of the impugned judgment and decree pending appeal' },
  { code: 'Sec. 482 BNSS / 438 CrPC', title: 'Anticipatory Bail', relief: 'grant anticipatory bail in the event of arrest' },
  { code: 'Sec. 480 / 483 BNSS', title: 'Regular Bail', relief: 'release the accused/applicant on regular bail on suitable terms' },
  { code: 'Sec. 228 / 355 BNSS', title: 'Exemption from Personal Appearance', relief: 'condone/exempt the personal appearance of the accused for the hearing date' },
  { code: 'Sec. 497 / 503 BNSS', title: 'Interim Custody of Property / Vehicle', relief: 'release the seized vehicle/property on interim custody upon indemnity/bond' },
  { code: 'Sec. 138 NI Act Notice', title: 'Statutory Cheque Bounce Demand Notice', relief: 'pay the cheque amount within 15 days of receipt of notice under Section 138 NI Act' }
];

const CITATIONS = [
  {
    id: '1',
    court: 'SUPREME COURT',
    state: 'Supreme Court of India',
    citation: '2020 INSC 104 | (2020) 5 SCC 1',
    title: 'Sushila Aggarwal vs. State (NCT of Delhi)',
    summary: 'Anticipatory bail protection need not be restricted to a fixed period and ordinarily continues till the end of trial.'
  },
  {
    id: '2',
    court: 'SUPREME COURT',
    state: 'Supreme Court of India',
    citation: '2022 INSC 690 | (2022) 10 SCC 51',
    title: 'Satender Kumar Antil vs. CBI',
    summary: 'Reaffirms bail principles, compliance with notice before arrest, and structured categories for bail/remand.'
  },
  {
    id: '3',
    court: 'SUPREME COURT',
    state: 'Supreme Court of India',
    citation: '2008 INSC 418 | (2008) 4 SCC 594',
    title: 'Anathula Sudhakar vs. P. Buchi Reddy',
    summary: 'Explains when a suit for bare injunction suffices versus when declaration of title and possession is required.'
  },
  {
    id: '4',
    court: 'SUPREME COURT',
    state: 'Supreme Court of India',
    citation: '2010 INSC 285 | (2010) 11 SCC 441',
    title: 'Rangappa vs. Sri Mohan',
    summary: 'Statutory presumption under Section 139 NI Act includes existence of legally enforceable debt, rebuttable on preponderance of probability.'
  },
  {
    id: '5',
    court: 'HIGH COURT',
    state: 'Karnataka',
    citation: '2024:KHC:18492 | ILR 2024 KAR 2110',
    title: 'Karnataka High Court — Quashing Civil-Cloaked Criminal Proceedings',
    summary: 'Inherent jurisdiction may be invoked where a civil dispute is given a criminal colour to exert pressure.'
  },
  {
    id: '6',
    court: 'HIGH COURT',
    state: 'Delhi',
    citation: '2024:DHC:4910 | 2024 DLT 312',
    title: 'Delhi High Court — Bank Guarantee & Interim Relief',
    summary: 'Interference with unconditional bank guarantees is limited to established egregious fraud or irretrievable injustice.'
  }
];

const CALENDAR_COUNTS_DEC_2026 = {
  '2026-12-12': 6,
  '2026-12-14': 6,
  '2026-12-15': 8,
  '2026-12-16': 9,
  '2026-12-17': 8,
  '2026-12-18': 8,
  '2026-12-19': 5,
  '2026-12-21': 1
};

const addDaysIso = (isoDate, days) => {
  const d = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(d.getTime())) return '2026-12-19';
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
};

const formatDisplayDate = (iso) => {
  if (!iso) return 'Disposed';
  if (iso === 'DATE_NOT_GIVEN') return 'Date Not Given';
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  return `${parts[2]}-${parts[1]}-${parts[0]}`;
};

export default function App() {
  const [activeTab, setActiveTab] = useState('ecourt');
  const [courtLevel, setCourtLevel] = useState('DISTRICT COURT');

  // Auth, 30-day free trial, and adjustable monthly subscription (default Rs. 50/month)
  const [advocate, setAdvocate] = useState({
    loggedIn: true,
    name: 'Adv. Karthik Gowda',
    barId: 'KAR/1428/2018',
    phone: '9845000001',
    trialStartDate: '2026-11-25',
    trialDays: 30,
    monthlyFee: 50,
    subscribed: false,
    forceExpiredPreview: false
  });
  const [showAccountModal, setShowAccountModal] = useState(false);
  const [showPricingEditor, setShowPricingEditor] = useState(false);

  // 1st Button: eCourt state
  const [ecourtSubView, setEcourtSubView] = useState('case_status');
  const [showHowEcourtWorks, setShowHowEcourtWorks] = useState(false);
  const [cases, setCases] = useState(INITIAL_CASES);
  const [myCasesMode, setMyCasesMode] = useState('MY_CASES');
  const [groupBy, setGroupBy] = useState('DATE_WISE');
  const [caseSearch, setCaseSearch] = useState('');
  const [selectedDate, setSelectedDate] = useState('2026-12-12');
  const [expandedGroups, setExpandedGroups] = useState({
    '2026-12-12': true,
    '2026-12-14': true
  });
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Case Status & Cause List selectors
  const [stateName, setStateName] = useState('Karnataka');
  const [districtName, setDistrictName] = useState('MYSURU');
  const [courtComplex, setCourtComplex] = useState('PRL. SENIOR CIVIL JUDGE AND CJM, MYSURU');
  const [selectedCourt, setSelectedCourt] = useState('');
  const [causeListDate, setCauseListDate] = useState('12/12/2026');
  const [causeListType, setCauseListType] = useState('CIVIL');
  const [activeLookupModal, setActiveLookupModal] = useState(null);
  const [lookupInput, setLookupInput] = useState('');
  const [lookupResult, setLookupResult] = useState(null);

  // Add / Bulk CNR & Client Update Modals
  const [showAddCnrModal, setShowAddCnrModal] = useState(false);
  const [newCnr, setNewCnr] = useState('');
  const [newCaseNumber, setNewCaseNumber] = useState('');
  const [newCourtName, setNewCourtName] = useState('PRL. SENIOR CIVIL JUDGE AND CJM, MYSURU');
  const [newNextDate, setNewNextDate] = useState('2026-12-18');
  const [newClientName, setNewClientName] = useState('');
  const [newClientPhone, setNewClientPhone] = useState('');
  const [bulkCnrText, setBulkCnrText] = useState('');

  const [clientUpdateCase, setClientUpdateCase] = useState(null);
  const [clientMessageText, setClientMessageText] = useState('');
  const [copiedId, setCopiedId] = useState('');

  // 2nd Button: All Drafts (CPC Rules/Sections + Custom Facts)
  const [draftSearch, setDraftSearch] = useState('');
  const [selectedProvision, setSelectedProvision] = useState(CPC_PROVISIONS[12]);
  const [customProvisionInput, setCustomProvisionInput] = useState('');
  const [draftCourt, setDraftCourt] = useState('IN THE COURT OF THE PRL. SENIOR CIVIL JUDGE AND CJM, MYSURU');
  const [draftCaseNo, setDraftCaseNo] = useState('O.S. No. 245/2025');
  const [draftApplicant, setDraftApplicant] = useState('Rameshchandra Gowda');
  const [draftOpponent, setDraftOpponent] = useState('Suresh Kumar & Ors.');
  const [draftFacts, setDraftFacts] = useState(
    'The Applicant is in peaceful possession of the schedule property and the opponent is attempting to interfere without lawful right.'
  );
  const [includeAffidavit, setIncludeAffidavit] = useState(true);

  // 4th Button: Citations of Apex Court & High Courts
  const [citationCourtFilter, setCitationCourtFilter] = useState('ALL');
  const [citationSearch, setCitationSearch] = useState('');

  // 5th Button: Sub-Registrar Property Assessment (SRO Value)
  const [propertyType, setPropertyType] = useState('Plot / Site');
  const [areaSqFt, setAreaSqFt] = useState('1200');
  const [guidanceRatePerSqFt, setGuidanceRatePerSqFt] = useState('3200');
  const [agreedSaleValue, setAgreedSaleValue] = useState('4200000');
  const [stampDutyPct, setStampDutyPct] = useState('5');
  const [cessSurchargePct, setCessSurchargePct] = useState('1');
  const [registrationPct, setRegistrationPct] = useState('1');

  // Trial & Subscription status
  const trialDaysUsed = useMemo(() => {
    const start = new Date(`${advocate.trialStartDate}T00:00:00`);
    const now = new Date('2026-12-12T00:00:00');
    const diff = Math.floor((now - start) / (1000 * 60 * 60 * 24));
    return Math.max(0, diff);
  }, [advocate.trialStartDate]);

  const trialDaysRemaining = Math.max(0, advocate.trialDays - trialDaysUsed);
  const isSubscriptionLocked =
    advocate.forceExpiredPreview || (!advocate.subscribed && trialDaysRemaining <= 0);

  const copyText = (text, key = 'copied') => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(key);
    setTimeout(() => setCopiedId(''), 1800);
  };

  // Refresh cases & update next hearing dates automatically
  const handleRefreshCases = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setCases((prev) =>
        prev.map((item) => {
          if (item.status === 'Disposed') return item;
          const base =
            item.nextHearingDate && item.nextHearingDate !== 'DATE_NOT_GIVEN'
              ? item.nextHearingDate
              : '2026-12-12';
          const updatedNext = addDaysIso(base, 7);
          return {
            ...item,
            nextHearingDate: updatedNext,
            todaysProceeding: `Synced from eCourt (${item.cnr}): Next hearing updated to ${formatDisplayDate(updatedNext)}.`
          };
        })
      );
      setIsRefreshing(false);
    }, 500);
  };

  const handleAddSingleCase = (e) => {
    e.preventDefault();
    if (!newCnr.trim() && !newCaseNumber.trim()) return;
    const cnrClean = newCnr.trim().toUpperCase() || `KAMY0100${Math.floor(1000 + Math.random() * 8999)}2026`;
    const item = {
      id: `c-${Date.now()}`,
      cnr: cnrClean,
      caseType: 'I.A.',
      caseNumber: newCaseNumber.trim() || cnrClean.slice(-8),
      courtLevel,
      state: stateName,
      district: districtName,
      courtName: newCourtName || courtComplex,
      petitioner: newClientName.trim() || 'Petitioner / Client',
      respondent: 'Respondent',
      stage: 'Pending Hearing',
      todaysProceeding: 'Added manually with CNR. Ready for hearing updates.',
      nextHearingDate: newNextDate || '2026-12-18',
      status: 'Pending',
      clientName: newClientName.trim() || 'Client',
      clientPhone: newClientPhone.trim() || '',
      act: 'Civil / Criminal Matter'
    };
    setCases((prev) => [item, ...prev]);
    setNewCnr('');
    setNewCaseNumber('');
    setNewClientName('');
    setNewClientPhone('');
    setShowAddCnrModal(false);
  };

  const handleBulkAddCnr = () => {
    const lines = bulkCnrText
      .split(/[
,;]+/)
      .map((s) => s.trim().toUpperCase())
      .filter(Boolean);
    if (!lines.length) return;
    const created = lines.map((cnrCode, idx) => ({
      id: `bulk-${Date.now()}-${idx}`,
      cnr: cnrCode,
      caseType: 'CNR',
      caseNumber: `CNR-${cnrCode.slice(-6)}`,
      courtLevel,
      state: stateName,
      district: districtName,
      courtName: courtComplex,
      petitioner: 'Client Matter',
      respondent: 'Opposite Party',
      stage: 'Listed',
      todaysProceeding: 'Imported via bulk CNR list.',
      nextHearingDate: addDaysIso('2026-12-12', (idx % 5) + 2),
      status: 'Pending',
      clientName: '',
      clientPhone: '',
      act: 'eCourt Tracked Matter'
    }));
    setCases((prev) => [...created, ...prev]);
    setBulkCnrText('');
    setShowAddCnrModal(false);
  };

  const openClientUpdate = (c) => {
    setClientUpdateCase(c);
    setClientMessageText(
      `Namaskara ${c.clientName || 'Client'}, update for ${c.caseNumber} (CNR: ${c.cnr}) at ${c.courtName}:
• Today's Status: ${c.todaysProceeding}
• Next Hearing Date: ${formatDisplayDate(c.nextHearingDate)}
— Adv. ${advocate.name}`
    );
  };

  const sendWhatsApp = () => {
    if (!clientUpdateCase) return;
    const phoneDigits = (clientUpdateCase.clientPhone || '').replace(/\D/g, '');
    const normalizedPhone = phoneDigits.length === 10 ? `91${phoneDigits}` : phoneDigits;
    const url = normalizedPhone
      ? `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(clientMessageText)}`
      : `https://wa.me/?text=${encodeURIComponent(clientMessageText)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const filteredCases = useMemo(() => {
    return cases.filter((c) => {
      const matchesLevel = c.courtLevel === courtLevel;
      const q = caseSearch.trim().toLowerCase();
      if (!q) return matchesLevel;
      return (
        matchesLevel &&
        (c.cnr.toLowerCase().includes(q) ||
          c.caseNumber.toLowerCase().includes(q) ||
          c.petitioner.toLowerCase().includes(q) ||
          c.respondent.toLowerCase().includes(q) ||
          c.clientName.toLowerCase().includes(q) ||
          c.courtName.toLowerCase().includes(q))
      );
    });
  }, [cases, courtLevel, caseSearch]);

  const disposedCases = filteredCases.filter((c) => c.status === 'Disposed');
  const dateNotGivenCases = filteredCases.filter(
    (c) => c.status !== 'Disposed' && c.nextHearingDate === 'DATE_NOT_GIVEN'
  );
  const datedCases = filteredCases.filter(
    (c) => c.status !== 'Disposed' && c.nextHearingDate && c.nextHearingDate !== 'DATE_NOT_GIVEN'
  );

  const groupedDatedCases = useMemo(() => {
    const map = {};
    datedCases.forEach((c) => {
      const key = groupBy === 'DATE_WISE' ? c.nextHearingDate : c.courtName;
      if (!map[key]) map[key] = [];
      map[key].push(c);
    });
    return Object.entries(map).sort((a, b) => a[0].localeCompare(b[0]));
  }, [datedCases, groupBy]);

  const filteredProvisions = useMemo(() => {
    const q = draftSearch.trim().toLowerCase();
    if (!q) return CPC_PROVISIONS;
    return CPC_PROVISIONS.filter(
      (p) => p.code.toLowerCase().includes(q) || p.title.toLowerCase().includes(q) || p.relief.toLowerCase().includes(q)
    );
  }, [draftSearch]);

  const activeHeadLabel = customProvisionInput.trim() || `${selectedProvision.code} — ${selectedProvision.title}`;
  const activeReliefText = customProvisionInput.trim()
    ? `pass appropriate orders in terms of ${customProvisionInput.trim()} in the interest of justice`
    : selectedProvision.relief;

  const generatedDraftText = useMemo(() => {
    const affidavitPart = includeAffidavit
      ? `

------------------------------------------------------------
VERIFYING AFFIDAVIT
------------------------------------------------------------
I, ${draftApplicant || '[Applicant Name]'}, do hereby solemnly state and declare on oath that I am the Applicant in the above matter, that the contents of the accompanying application are true and correct to the best of my knowledge, information and belief, and that no part of it is false.

Deponent: ${draftApplicant || '[Applicant Name]'}`
      : '';

    return `${draftCourt || 'IN THE COURT OF COMPETENT JURISDICTION'}
Case No.: ${draftCaseNo || '____ / 2026'}

BETWEEN:
${draftApplicant || '[Applicant / Petitioner Name]'}          ... Applicant
AND
${draftOpponent || '[Respondent / Defendant Name]'}        ... Respondent

APPLICATION UNDER ${activeHeadLabel.toUpperCase()}

The Applicant above named respectfully submits as follows:

1. That the above matter is pending before this Hon'ble Court for adjudication according to law.

2. FACTS OF THE CASE:
${draftFacts || '[Enter case facts here]'}

3. GROUNDS:
That the Applicant has a bonafide case on merits and the statutory requirements under ${activeHeadLabel} are satisfied. Non-grant of relief at this stage would cause grave hardship and prejudice to the Applicant.

PRAYER:
Wherefore, it is most respectfully prayed that this Hon'ble Court may be pleased to ${activeReliefText}, in the interest of justice and equity.

Place: ${districtName}
Date: 12/12/2026                                          Advocate for Applicant${affidavitPart}`;
  }, [draftCourt, draftCaseNo, draftApplicant, draftOpponent, activeHeadLabel, draftFacts, activeReliefText, includeAffidavit, districtName]);

  const filteredCitations = useMemo(() => {
    const q = citationSearch.trim().toLowerCase();
    return CITATIONS.filter((item) => {
      const courtOk = citationCourtFilter === 'ALL' || item.court === citationCourtFilter;
      if (!courtOk) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.citation.toLowerCase().includes(q) ||
        item.state.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q)
      );
    });
  }, [citationCourtFilter, citationSearch]);

  // Sub-Registrar Property Assessment calculations
  const sroCalc = useMemo(() => {
    const area = Math.max(0, parseFloat(areaSqFt) || 0);
    const rate = Math.max(0, parseFloat(guidanceRatePerSqFt) || 0);
    const guidanceTotal = area * rate;
    const consideration = Math.max(0, parseFloat(agreedSaleValue) || 0);
    const assessableValue = Math.max(guidanceTotal, consideration);
    const stampDuty = (assessableValue * (parseFloat(stampDutyPct) || 0)) / 100;
    const cessSurcharge = (assessableValue * (parseFloat(cessSurchargePct) || 0)) / 100;
    const registrationFee = (assessableValue * (parseFloat(registrationPct) || 0)) / 100;
    const totalOutflow = stampDuty + cessSurcharge + registrationFee;
    return {
      guidanceTotal,
      consideration,
      assessableValue,
      basisUsed: consideration >= guidanceTotal ? 'Agreed Sale / Consideration Value' : 'Guidance Value (Govt. Rate)',
      stampDuty,
      cessSurcharge,
      registrationFee,
      totalOutflow
    };
  }, [areaSqFt, guidanceRatePerSqFt, agreedSaleValue, stampDutyPct, cessSurchargePct, registrationPct]);

  const formatINR = (num) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(Math.round(num || 0));

  const runLookup = (type) => {
    const trimmed = lookupInput.trim();
    const match =
      cases.find(
        (c) =>
          c.cnr.toLowerCase().includes(trimmed.toLowerCase()) ||
          c.caseNumber.toLowerCase().includes(trimmed.toLowerCase()) ||
          c.petitioner.toLowerCase().includes(trimmed.toLowerCase())
      ) || cases[0];
    setLookupResult({
      queryType: type,
      queryValue: trimmed || match.cnr,
      matchedCase: match
    });
  };

  const caseStatusTiles = [
    { label: 'Case Number', icon: FileText },
    { label: 'Party Name', icon: User },
    { label: 'Filing Number', icon: FileCheck2 },
    { label: 'FIR Number', icon: ShieldCheck },
    { label: 'Advocate', icon: Briefcase },
    { label: 'Act', icon: Gavel },
    { label: 'Case Type', icon: ClipboardList },
    { label: 'Caveat', icon: Lock },
    { label: 'Pre Trial Application', icon: Scale }
  ];

  const dec2026Weeks = [
    [
      { day: '29', iso: null, muted: true },
      { day: '30', iso: null, muted: true },
      { day: '1', iso: '2026-12-01' },
      { day: '2', iso: '2026-12-02' },
      { day: '3', iso: '2026-12-03' },
      { day: '4', iso: '2026-12-04' },
      { day: '5', iso: '2026-12-05' }
    ],
    [
      { day: '6', iso: '2026-12-06' },
      { day: '7', iso: '2026-12-07' },
      { day: '8', iso: '2026-12-08' },
      { day: '9', iso: '2026-12-09' },
      { day: '10', iso: '2026-12-10' },
      { day: '11', iso: '2026-12-11' },
      { day: '12', iso: '2026-12-12', isToday: true }
    ],
    [
      { day: '13', iso: '2026-12-13' },
      { day: '14', iso: '2026-12-14' },
      { day: '15', iso: '2026-12-15' },
      { day: '16', iso: '2026-12-16' },
      { day: '17', iso: '2026-12-17' },
      { day: '18', iso: '2026-12-18' },
      { day: '19', iso: '2026-12-19' }
    ],
    [
      { day: '20', iso: '2026-12-20' },
      { day: '21', iso: '2026-12-21' },
      { day: '22', iso: '2026-12-22' },
      { day: '23', iso: '2026-12-23' },
      { day: '24', iso: '2026-12-24' },
      { day: '25', iso: '2026-12-25' },
      { day: '26', iso: '2026-12-26' }
    ],
    [
      { day: '27', iso: '2026-12-27' },
      { day: '28', iso: '2026-12-28' },
      { day: '29', iso: '2026-12-29' },
      { day: '30', iso: '2026-12-30' },
      { day: '31', iso: '2026-12-31' },
      { day: '1', iso: null, muted: true },
      { day: '2', iso: null, muted: true }
    ]
  ];

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-0 sm:p-3">
      <div className="w-full max-w-[430px] h-[100dvh] sm:h-[840px] bg-[#F7FBFE] flex flex-col relative overflow-hidden sm:rounded-[28px] shadow-2xl border border-slate-700">
        {/* Top eCourt-style Header */}
        <header className="bg-[#EBF7FC] border-b border-[#CFE7F3] px-3 py-2.5 flex items-center justify-between shrink-0">
          <button
            type="button"
            onClick={() => setShowAccountModal(true)}
            className="p-2 rounded-lg text-[#0288D1] hover:bg-white/70 active:scale-95"
            aria-label="Advocate Account and Subscription"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-1.5 bg-white/80 p-1 rounded-lg border border-[#C6E3F1]">
            <button
              type="button"
              onClick={() => setCourtLevel('DISTRICT COURT')}
              className={`px-3 py-1 rounded text-[11px] font-bold tracking-wide transition ${
                courtLevel === 'DISTRICT COURT'
                  ? 'bg-[#D6EEF8] text-[#0F2942] shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              DISTRICT COURT
            </button>
            <button
              type="button"
              onClick={() => setCourtLevel('HIGH COURT')}
              className={`px-3 py-1 rounded text-[11px] font-bold tracking-wide transition ${
                courtLevel === 'HIGH COURT'
                  ? 'bg-[#D6EEF8] text-[#0F2942] shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              HIGH COURT
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowAccountModal(true)}
            className="flex items-center gap-1 px-2 py-1 rounded-full bg-white border border-[#BFE0F0] text-[10px] font-bold text-[#0277BD]"
          >
            <span>{advocate.subscribed ? 'PRO' : `${trialDaysRemaining}d FREE`}</span>
            <MoreVertical className="w-3.5 h-3.5 text-[#0288D1]" />
          </button>
        </header>

        {/* Main Scrollable Content */}
        <main className="flex-1 overflow-y-auto px-3 py-3 space-y-3 pb-20">
          {/* Subscription / 30-Day Free Trial Gate if expired */}
          {isSubscriptionLocked ? (
            <div className="bg-white border border-amber-300 rounded-xl p-4 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-amber-700 font-bold text-sm">
                <Lock className="w-4 h-4" />
                <span>30-Day Free Trial Ended</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Your {advocate.trialDays}-day free trial has ended. Continue using eCourt diary, CPC/BNSS drafts,
                e-Filing links, AI citations, and SRO property assessment for{' '}
                <strong className="text-slate-900">₹{advocate.monthlyFee}/month</strong>.
              </p>
              <button
                type="button"
                onClick={() =>
                  setAdvocate((prev) => ({ ...prev, subscribed: true, forceExpiredPreview: false }))
                }
                className="w-full py-2.5 rounded-lg bg-[#0288D1] text-white text-xs font-bold hover:bg-[#0277BD]"
              >
                Activate Subscription — ₹{advocate.monthlyFee} / Month
              </button>
              <button
                type="button"
                onClick={() =>
                  setAdvocate((prev) => ({ ...prev, forceExpiredPreview: false }))
                }
                className="w-full py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-600"
              >
                Exit Lock Preview
              </button>
            </div>
          ) : (
            <>
              {/* 1ST BUTTON: ECOURT (All 4 screens + How it works + CNR refresh + Client WhatsApp updates) */}
              {activeTab === 'ecourt' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h1 className="text-base font-bold text-slate-800">eCourt & Case Diary</h1>
                      <p className="text-[11px] text-slate-500">
                        {courtLevel} • {stateName} / {districtName}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowHowEcourtWorks((v) => !v)}
                      className="px-2.5 py-1.5 rounded-lg bg-[#EBF7FC] border border-[#BDE0F0] text-[11px] font-bold text-[#0277BD]"
                    >
                      {showHowEcourtWorks ? 'Hide Guide' : 'How e-Court Works?'}
                    </button>
                  </div>

                  {showHowEcourtWorks && (
                    <div className="bg-[#EBF7FC] border border-[#BDE0F0] rounded-xl p-3 text-xs text-slate-700 space-y-1.5">
                      <p className="font-bold text-[#0F2942]">Simple Guide for Advocates & Clients:</p>
                      <p>1. <strong>Case Status:</strong> Search by CNR, Case No., Party, Filing/FIR No., Advocate, Act, Case Type, Caveat, or Pre-Trial Application.</p>
                      <p>2. <strong>Cause List:</strong> Pick State, District, Court Complex, Court, Date, and Civil/Criminal daily board.</p>
                      <p>3. <strong>Calendar & My Cases:</strong> Save CNRs, tap Refresh to update next hearing dates, and send updates to clients via WhatsApp.</p>
                    </div>
                  )}

                  {/* 4 Sub-screen selector inside 1st button */}
                  <div className="grid grid-cols-4 gap-1 bg-white p-1 rounded-xl border border-slate-200">
                    {[
                      { id: 'case_status', label: 'Case Status' },
                      { id: 'cause_list', label: 'Cause List' },
                      { id: 'calendar', label: 'Calendar' },
                      { id: 'my_cases', label: 'My Cases' }
                    ].map((sub) => (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => setEcourtSubView(sub.id)}
                        className={`py-1.5 rounded-lg text-[11px] font-bold transition ${
                          ecourtSubView === sub.id
                            ? 'bg-[#03A9F4] text-white'
                            : 'text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {sub.label}
                      </button>
                    ))}
                  </div>

                  {/* SCREEN 1: CASE STATUS (All 9 options) */}
                  {ecourtSubView === 'case_status' && (
                    <div className="bg-white rounded-xl border border-slate-200 p-3 space-y-3 shadow-sm">
                      <div className="grid grid-cols-2 gap-2">
                        <select
                          value={stateName}
                          onChange={(e) => setStateName(e.target.value)}
                          className="border border-slate-300 rounded-lg px-2.5 py-2 text-xs font-medium bg-white"
                        >
                          <option>Karnataka</option>
                          <option>Maharashtra</option>
                          <option>Tamil Nadu</option>
                          <option>Kerala</option>
                          <option>Telangana</option>
                          <option>Delhi</option>
                        </select>
                        <select
                          value={districtName}
                          onChange={(e) => setDistrictName(e.target.value)}
                          className="border border-slate-300 rounded-lg px-2.5 py-2 text-xs font-medium bg-white"
                        >
                          <option>MYSURU</option>
                          <option>BENGALURU</option>
                          <option>MANDYA</option>
                          <option>HASSAN</option>
                          <option>MANGALURU</option>
                        </select>
                      </div>

                      <div className="grid grid-cols-3 gap-2 pt-1">
                        {caseStatusTiles.map((tile) => {
                          const Icon = tile.icon;
                          return (
                            <button
                              key={tile.label}
                              type="button"
                              onClick={() => {
                                setActiveLookupModal(tile.label);
                                setLookupInput('');
                                setLookupResult(null);
                              }}
                              className="flex flex-col items-center justify-center p-2.5 rounded-xl border border-slate-200 bg-[#FAFDFF] hover:bg-[#EBF7FC] text-center gap-1.5 active:scale-95"
                            >
                              <Icon className="w-5 h-5 text-slate-600" />
                              <span className="text-[11px] font-semibold text-slate-700 leading-tight">
                                {tile.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* SCREEN 2: CAUSE LIST */}
                  {ecourtSubView === 'cause_list' && (
                    <div className="bg-white rounded-xl border border-slate-200 p-3 space-y-2.5 shadow-sm">
                      <div className="grid grid-cols-2 gap-2">
                        <select
                          value={stateName}
                          onChange={(e) => setStateName(e.target.value)}
                          className="border border-slate-300 rounded-lg px-2.5 py-2 text-xs font-medium bg-white"
                        >
                          <option>Karnataka</option>
                          <option>Kerala</option>
                          <option>Tamil Nadu</option>
                        </select>
                        <select
                          value={districtName}
                          onChange={(e) => setDistrictName(e.target.value)}
                          className="border border-slate-300 rounded-lg px-2.5 py-2 text-xs font-medium bg-white"
                        >
                          <option>MYSURU</option>
                          <option>BENGALURU</option>
                          <option>MANDYA</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          Court Complex*
                        </label>
                        <select
                          value={courtComplex}
                          onChange={(e) => setCourtComplex(e.target.value)}
                          className="w-full border border-slate-300 rounded-lg px-2.5 py-2 text-xs bg-white"
                        >
                          <option>PRL. SENIOR CIVIL JUDGE AND CJM, MYSURU</option>
                          <option>DISTRICT AND SESSIONS COURT COMPLEX, MYSURU</option>
                          <option>FAMILY COURT COMPLEX, MYSURU</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          Select court*
                        </label>
                        <select
                          value={selectedCourt}
                          onChange={(e) => setSelectedCourt(e.target.value)}
                          className="w-full border border-slate-300 rounded-lg px-2.5 py-2 text-xs bg-white"
                        >
                          <option value="">Select court</option>
                          <option value="Court 1">Prl. Senior Civil Judge & CJM</option>
                          <option value="Court 2">II Addl. Civil Judge & JMFC</option>
                          <option value="Court 3">III Addl. Senior Civil Judge</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          Cause List Date*
                        </label>
                        <input
                          type="text"
                          value={causeListDate}
                          onChange={(e) => setCauseListDate(e.target.value)}
                          className="w-full border border-slate-300 rounded-lg px-2.5 py-2 text-xs"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => setCauseListType('CIVIL')}
                          className={`py-2.5 rounded-lg text-xs font-bold text-white ${
                            causeListType === 'CIVIL' ? 'bg-[#0288D1]' : 'bg-slate-500'
                          }`}
                        >
                          CIVIL
                        </button>
                        <button
                          type="button"
                          onClick={() => setCauseListType('CRIMINAL')}
                          className={`py-2.5 rounded-lg text-xs font-bold text-white ${
                            causeListType === 'CRIMINAL' ? 'bg-[#0288D1]' : 'bg-slate-500'
                          }`}
                        >
                          CRIMINAL
                        </button>
                      </div>

                      <div className="bg-[#F4FAFD] border border-[#D4ECF7] rounded-lg p-2.5 space-y-1.5">
                        <div className="text-[11px] font-bold text-[#0F2942]">
                          {causeListType} Cause List • {causeListDate} • {courtComplex}
                        </div>
                        {filteredCases.slice(0, 3).map((item) => (
                          <div key={item.id} className="bg-white p-2 rounded border border-slate-200 text-xs">
                            <div className="font-bold text-slate-800">{item.caseNumber} — CNR: {item.cnr}</div>
                            <div className="text-slate-600">{item.petitioner} vs. {item.respondent}</div>
                            <div className="text-[11px] text-[#0277BD] font-medium">Stage: {item.stage}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* SCREEN 3: CALENDAR (December 2026 grid + date selection) */}
                  {ecourtSubView === 'calendar' && (
                    <div className="bg-white rounded-xl border border-slate-200 p-3 space-y-2.5 shadow-sm">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                        <span className="text-xs font-bold text-slate-800">Todays Case List</span>
                        <span className="text-xs font-bold text-slate-700">{formatDisplayDate(selectedDate)}</span>
                      </div>
                      <div className="text-center text-sm font-bold text-[#0288D1]">December 2026</div>
                      <div className="grid grid-cols-7 text-center text-[11px] font-semibold text-slate-500">
                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                          <div key={d}>{d}</div>
                        ))}
                      </div>
                      <div className="space-y-1.5">
                        {dec2026Weeks.map((week, wIdx) => (
                          <div key={wIdx} className="grid grid-cols-7 gap-1 text-center">
                            {week.map((cell, cIdx) => {
                              const count = cell.iso ? CALENDAR_COUNTS_DEC_2026[cell.iso] : null;
                              const isSelected = cell.iso && cell.iso === selectedDate;
                              return (
                                <button
                                  key={cIdx}
                                  type="button"
                                  disabled={!cell.iso}
                                  onClick={() => cell.iso && setSelectedDate(cell.iso)}
                                  className={`rounded flex flex-col items-center justify-between py-0.5 min-h-[38px] ${
                                    isSelected
                                      ? 'bg-[#03A9F4] text-white font-bold'
                                      : cell.muted
                                      ? 'text-slate-300'
                                      : 'text-[#0288D1] font-semibold hover:bg-sky-50'
                                  }`}
                                >
                                  <span className="text-xs">{cell.day}</span>
                                  {count ? (
                                    <span
                                      className={`w-full text-[10px] font-bold rounded-sm ${
                                        isSelected ? 'bg-[#0288D1] text-white' : 'bg-[#C4A468] text-white'
                                      }`}
                                    >
                                      {count}
                                    </span>
                                  ) : (
                                    <span className="h-[14px]" />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* SCREEN 4: MY CASES (DATE WISE / DISTRICT WISE, CNR upload, Refresh, Client WhatsApp) */}
                  {ecourtSubView === 'my_cases' && (
                    <div className="bg-white rounded-xl border border-slate-200 p-3 space-y-2.5 shadow-sm">
                      <div className="grid grid-cols-2 gap-1.5">
                        <button
                          type="button"
                          onClick={() => setMyCasesMode('CALENDAR')}
                          className={`py-2 rounded-lg text-xs font-bold ${
                            myCasesMode === 'CALENDAR' ? 'bg-[#03A9F4] text-white' : 'bg-slate-600 text-white'
                          }`}
                        >
                          CALENDAR
                        </button>
                        <button
                          type="button"
                          onClick={() => setMyCasesMode('MY_CASES')}
                          className={`py-2 rounded-lg text-xs font-bold ${
                            myCasesMode === 'MY_CASES' ? 'bg-[#03A9F4] text-white' : 'bg-slate-600 text-white'
                          }`}
                        >
                          MY CASES ({filteredCases.length})
                        </button>
                      </div>

                      <div className="grid grid-cols-2 border-b border-slate-200 text-xs font-bold">
                        <button
                          type="button"
                          onClick={() => setGroupBy('DATE_WISE')}
                          className={`py-2 border-b-2 ${
                            groupBy === 'DATE_WISE'
                              ? 'border-[#03A9F4] text-[#0288D1]'
                              : 'border-transparent text-slate-500'
                          }`}
                        >
                          DATE WISE
                        </button>
                        <button
                          type="button"
                          onClick={() => setGroupBy('DISTRICT_WISE')}
                          className={`py-2 border-b-2 ${
                            groupBy === 'DISTRICT_WISE'
                              ? 'border-[#03A9F4] text-[#0288D1]'
                              : 'border-transparent text-slate-500'
                          }`}
                        >
                          DISTRICT WISE
                        </button>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <div className="flex-1 flex items-center border border-slate-300 rounded-lg px-2 py-1.5 bg-white">
                          <Search className="w-4 h-4 text-slate-400 mr-1.5" />
                          <input
                            type="text"
                            value={caseSearch}
                            onChange={(e) => setCaseSearch(e.target.value)}
                            placeholder="Enter CNR, case no, party..."
                            className="w-full text-xs focus:outline-none"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowAddCnrModal(true)}
                          className="px-2.5 py-2 rounded-lg bg-[#0288D1] text-white text-xs font-bold flex items-center gap-1"
                        >
                          <Plus className="w-3.5 h-3.5" /> CNR
                        </button>
                        <button
                          type="button"
                          onClick={handleRefreshCases}
                          className="p-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50"
                          title="Refresh next hearing dates"
                        >
                          <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-[#0288D1]' : ''}`} />
                        </button>
                      </div>

                      {/* Accordions matching screenshot */}
                      <div className="bg-[#EBF7FC] px-3 py-2 rounded-lg text-xs font-bold text-slate-800 flex justify-between">
                        <span>Disposed Cases List ({disposedCases.length})</span>
                      </div>
                      <div className="bg-[#EBF7FC] px-3 py-2 rounded-lg text-xs font-bold text-slate-800 flex justify-between">
                        <span>Date Not Given ({dateNotGivenCases.length})</span>
                      </div>
                      <div className="bg-[#03A9F4] text-white text-center py-1.5 rounded-lg text-xs font-bold">
                        December 2026
                      </div>

                      {groupedDatedCases.map(([groupKey, groupItems]) => {
                        const isOpen = !!expandedGroups[groupKey];
                        return (
                          <div key={groupKey} className="border border-[#CFE7F3] rounded-lg overflow-hidden">
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedGroups((prev) => ({ ...prev, [groupKey]: !prev[groupKey] }))
                              }
                              className="w-full bg-[#EBF7FC] px-3 py-2 flex items-center justify-between text-xs font-bold text-slate-800"
                            >
                              <span>
                                {groupBy === 'DATE_WISE' ? formatDisplayDate(groupKey) : groupKey} ({groupItems.length})
                              </span>
                              <span className="text-[#0288D1]">{isOpen ? '−' : '+'}</span>
                            </button>
                            {isOpen && (
                              <div className="p-2 space-y-2 bg-white">
                                {groupItems.map((c) => (
                                  <div key={c.id} className="border border-slate-200 rounded-lg p-2.5 text-xs space-y-1.5">
                                    <div className="flex items-start justify-between gap-2">
                                      <div>
                                        <div className="font-bold text-slate-900">{c.caseNumber}</div>
                                        <div className="text-[11px] text-slate-500">CNR: {c.cnr}</div>
                                      </div>
                                      <span className="px-2 py-0.5 rounded bg-sky-50 text-[#0277BD] text-[10px] font-bold">
                                        Next: {formatDisplayDate(c.nextHearingDate)}
                                      </span>
                                    </div>
                                    <div className="text-slate-700">
                                      {c.petitioner} vs. {c.respondent}
                                    </div>
                                    <div className="text-[11px] text-slate-600 bg-slate-50 p-1.5 rounded">
                                      {c.todaysProceeding}
                                    </div>
                                    <div className="flex items-center justify-between pt-1">
                                      <span className="text-[11px] text-slate-500">
                                        Client: {c.clientName || '—'} {c.clientPhone ? `(${c.clientPhone})` : ''}
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() => openClientUpdate(c)}
                                        className="px-2.5 py-1 rounded bg-emerald-600 text-white text-[11px] font-bold flex items-center gap-1"
                                      >
                                        <Send className="w-3 h-3" /> Send Client Update
                                      </button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* 2ND BUTTON: ALL DRAFT (CPC Rules/Sections + Custom Facts Builder) */}
              {activeTab === 'all_draft' && (
                <div className="space-y-3">
                  <div>
                    <h1 className="text-base font-bold text-slate-800">All Drafts — CPC Rules, Sections & Facts</h1>
                    <p className="text-[11px] text-slate-500">
                      Select any CPC Order/Rule or Section head, add case facts, and generate your draft.
                    </p>
                  </div>

                  <div className="bg-white rounded-xl border border-slate-200 p-3 space-y-2.5 shadow-sm">
                    <div className="flex items-center border border-slate-300 rounded-lg px-2.5 py-1.5">
                      <Search className="w-4 h-4 text-slate-400 mr-2" />
                      <input
                        type="text"
                        value={draftSearch}
                        onChange={(e) => setDraftSearch(e.target.value)}
                        placeholder="Search CPC Order, Rule, Section or Bail..."
                        className="w-full text-xs focus:outline-none"
                      />
                    </div>

                    <div className="flex gap-1.5 overflow-x-auto pb-1">
                      {filteredProvisions.map((prov) => {
                        const active = !customProvisionInput.trim() && selectedProvision.code === prov.code;
                        return (
                          <button
                            key={prov.code}
                            type="button"
                            onClick={() => {
                              setCustomProvisionInput('');
                              setSelectedProvision(prov);
                            }}
                            className={`shrink-0 px-2.5 py-1.5 rounded-lg text-[11px] font-bold border ${
                              active
                                ? 'bg-[#0288D1] text-white border-[#0288D1]'
                                : 'bg-slate-50 text-slate-700 border-slate-200'
                            }`}
                          >
                            {prov.code}
                          </button>
                        );
                      })}
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        Or Type Any Custom Section / Rule / Application Head
                      </label>
                      <input
                        type="text"
                        value={customProvisionInput}
                        onChange={(e) => setCustomProvisionInput(e.target.value)}
                        placeholder="e.g., Order XXXIX Rule 4 CPC for Vacation of Injunction"
                        className="w-full border border-slate-300 rounded-lg px-2.5 py-2 text-xs"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 mb-1">Case Number</label>
                        <input
                          type="text"
                          value={draftCaseNo}
                          onChange={(e) => setDraftCaseNo(e.target.value)}
                          className="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 mb-1">Applicant / Party</label>
                        <input
                          type="text"
                          value={draftApplicant}
                          onChange={(e) => setDraftApplicant(e.target.value)}
                          className="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-xs"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-600 mb-1">Court Name</label>
                      <input
                        type="text"
                        value={draftCourt}
                        onChange={(e) => setDraftCourt(e.target.value)}
                        className="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-600 mb-1">
                        Facts of Your Case
                      </label>
                      <textarea
                        rows={3}
                        value={draftFacts}
                        onChange={(e) => setDraftFacts(e.target.value)}
                        className="w-full border border-slate-300 rounded-lg px-2.5 py-2 text-xs"
                      />
                    </div>

                    <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
                      <input
                        type="checkbox"
                        checked={includeAffidavit}
                        onChange={(e) => setIncludeAffidavit(e.target.checked)}
                      />
                      Include Supporting / Verifying Affidavit
                    </label>
                  </div>

                  {/* Draft Preview Box */}
                  <div className="bg-white rounded-xl border border-slate-200 p-3 space-y-2 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-800">Generated Draft Preview</span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => copyText(generatedDraftText, 'draft')}
                          className="px-2.5 py-1 rounded bg-[#0288D1] text-white text-[11px] font-bold flex items-center gap-1"
                        >
                          {copiedId === 'draft' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                          {copiedId === 'draft' ? 'Copied' : 'Copy'}
                        </button>
                        <button
                          type="button"
                          onClick={() => window.print()}
                          className="px-2 py-1 rounded border border-slate-300 text-slate-700 text-[11px] font-bold flex items-center gap-1"
                        >
                          <Printer className="w-3 h-3" /> Print
                        </button>
                      </div>
                    </div>
                    <pre className="whitespace-pre-wrap font-mono text-[11px] bg-slate-50 p-2.5 rounded-lg border border-slate-200 text-slate-800 max-h-64 overflow-y-auto">
                      {generatedDraftText}
                    </pre>
                  </div>
                </div>
              )}

              {/* 3RD BUTTON: E-FILING */}
              {activeTab === 'efiling' && (
                <div className="space-y-3">
                  <div>
                    <h1 className="text-base font-bold text-slate-800">e-Filing Portal</h1>
                    <p className="text-[11px] text-slate-500">
                      Access official e-Filing and e-Court Fee portals cleanly after preparing your case and draft.
                    </p>
                  </div>

                  <div className="bg-white rounded-xl border border-slate-200 p-3.5 space-y-3 shadow-sm">
                    <div className="text-xs font-bold text-slate-800">Steps Before Filing:</div>
                    <ol className="list-decimal list-inside text-xs text-slate-700 space-y-1.5">
                      <li>Verify CNR / Party details and next hearing dates in <strong>ecourt</strong>.</li>
                      <li>Prepare your pleading under the exact CPC/statute head in <strong>All draft</strong>.</li>
                      <li>Upload PDFs, sign/verify, and pay court fees on the official portal below.</li>
                    </ol>

                    <div className="space-y-2 pt-1">
                      <a
                        href="https://efiling.ecourts.gov.in/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2.5 px-3 rounded-lg bg-[#0288D1] text-white text-xs font-bold flex items-center justify-between"
                      >
                        <span>Open eCourts e-Filing Portal (efiling.ecourts.gov.in)</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                      <a
                        href="https://www.shcilestamp.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2.5 px-3 rounded-lg border border-[#0288D1] text-[#0277BD] text-xs font-bold flex items-center justify-between bg-sky-50/50"
                      >
                        <span>e-Stamp & Fee Portal (SHCIL)</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {/* 4TH BUTTON: CITATIONS OF APEX COURT & HIGH COURTS */}
              {activeTab === 'citations' && (
                <div className="space-y-3">
                  <div>
                    <h1 className="text-base font-bold text-slate-800">Citations of Apex Court & High Courts</h1>
                    <p className="text-[11px] text-slate-500">
                      Search Supreme Court and High Court authorities and send them straight into your draft.
                    </p>
                  </div>

                  <div className="bg-white rounded-xl border border-slate-200 p-3 space-y-2.5 shadow-sm">
                    <div className="grid grid-cols-3 gap-1.5">
                      {[
                        { id: 'ALL', label: 'All Courts' },
                        { id: 'SUPREME COURT', label: 'Supreme Court' },
                        { id: 'HIGH COURT', label: 'High Courts' }
                      ].map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setCitationCourtFilter(f.id)}
                          className={`py-1.5 rounded-lg text-[11px] font-bold ${
                            citationCourtFilter === f.id
                              ? 'bg-[#0288D1] text-white'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center border border-slate-300 rounded-lg px-2.5 py-1.5">
                      <Search className="w-4 h-4 text-slate-400 mr-2" />
                      <input
                        type="text"
                        value={citationSearch}
                        onChange={(e) => setCitationSearch(e.target.value)}
                        placeholder="Search bail, injunction, 138, Karnataka, Delhi..."
                        className="w-full text-xs focus:outline-none"
                      />
                    </div>

                    <div className="space-y-2">
                      {filteredCitations.map((item) => (
                        <div key={item.id} className="border border-slate-200 rounded-lg p-2.5 space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-sky-50 text-[#0277BD]">
                              {item.court} • {item.state}
                            </span>
                            <span className="text-[11px] font-mono font-semibold text-slate-700">
                              {item.citation}
                            </span>
                          </div>
                          <div className="text-xs font-bold text-slate-900">{item.title}</div>
                          <p className="text-[11px] text-slate-600 leading-relaxed">{item.summary}</p>
                          <div className="flex items-center justify-end gap-1.5 pt-1">
                            <button
                              type="button"
                              onClick={() => copyText(`${item.title} (${item.citation})`, item.id)}
                              className="px-2 py-1 rounded border border-slate-300 text-[11px] font-semibold text-slate-700 flex items-center gap-1"
                            >
                              {copiedId === item.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                              Copy
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setDraftFacts(
                                  (prev) => `${prev}
Reliance is placed on ${item.title} (${item.citation}): ${item.summary}`
                                );
                                setActiveTab('all_draft');
                              }}
                              className="px-2.5 py-1 rounded bg-[#0288D1] text-white text-[11px] font-bold"
                            >
                              Add to Draft
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* 5TH BUTTON: SUB-REGISTRAR VALUE OF PROPERTY ASSESSMENT */}
              {activeTab === 'sro_value' && (
                <div className="space-y-3">
                  <div>
                    <h1 className="text-base font-bold text-slate-800">Sub-Registrar Property Assessment</h1>
                    <p className="text-[11px] text-slate-500">
                      Compare Guidance Value vs. Agreed Consideration Value and estimate stamp & registration charges.
                    </p>
                  </div>

                  <div className="bg-white rounded-xl border border-slate-200 p-3 space-y-2.5 shadow-sm">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 mb-1">Property Type</label>
                        <select
                          value={propertyType}
                          onChange={(e) => setPropertyType(e.target.value)}
                          className="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-xs bg-white"
                        >
                          <option>Plot / Site</option>
                          <option>Apartment / Flat</option>
                          <option>Building / Commercial</option>
                          <option>Agricultural Land</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 mb-1">Area (Sq. Ft.)</label>
                        <input
                          type="number"
                          value={areaSqFt}
                          onChange={(e) => setAreaSqFt(e.target.value)}
                          className="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-xs"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 mb-1">
                          Guidance Rate (₹ / Sq.Ft.)
                        </label>
                        <input
                          type="number"
                          value={guidanceRatePerSqFt}
                          onChange={(e) => setGuidanceRatePerSqFt(e.target.value)}
                          className="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 mb-1">
                          Agreed Sale Value (₹)
                        </label>
                        <input
                          type="number"
                          value={agreedSaleValue}
                          onChange={(e) => setAgreedSaleValue(e.target.value)}
                          className="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-xs"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 mb-1">Stamp Duty %</label>
                        <input
                          type="number"
                          step="0.1"
                          value={stampDutyPct}
                          onChange={(e) => setStampDutyPct(e.target.value)}
                          className="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 mb-1">Cess/Surchg %</label>
                        <input
                          type="number"
                          step="0.1"
                          value={cessSurchargePct}
                          onChange={(e) => setCessSurchargePct(e.target.value)}
                          className="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 mb-1">Reg. Fee %</label>
                        <input
                          type="number"
                          step="0.1"
                          value={registrationPct}
                          onChange={(e) => setRegistrationPct(e.target.value)}
                          className="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-xs"
                        />
                      </div>
                    </div>

                    <div className="bg-[#F4FAFD] border border-[#CFE7F3] rounded-xl p-3 space-y-1.5 text-xs">
                      <div className="flex justify-between text-slate-600">
                        <span>Total Guidance Value:</span>
                        <span className="font-semibold">{formatINR(sroCalc.guidanceTotal)}</span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>Agreed Consideration:</span>
                        <span className="font-semibold">{formatINR(sroCalc.consideration)}</span>
                      </div>
                      <div className="flex justify-between text-slate-800 font-bold pt-1 border-t border-sky-100">
                        <span>Assessable Value (Higher):</span>
                        <span className="text-[#0277BD]">{formatINR(sroCalc.assessableValue)}</span>
                      </div>
                      <div className="text-[11px] text-slate-500">Basis: {sroCalc.basisUsed}</div>
                      <div className="flex justify-between text-slate-700 pt-1">
                        <span>Stamp Duty ({stampDutyPct}%):</span>
                        <span>{formatINR(sroCalc.stampDuty)}</span>
                      </div>
                      <div className="flex justify-between text-slate-700">
                        <span>Cess / Surcharge ({cessSurchargePct}%):</span>
                        <span>{formatINR(sroCalc.cessSurcharge)}</span>
                      </div>
                      <div className="flex justify-between text-slate-700">
                        <span>Registration Fee ({registrationPct}%):</span>
                        <span>{formatINR(sroCalc.registrationFee)}</span>
                      </div>
                      <div className="flex justify-between text-sm font-bold text-slate-900 pt-1.5 border-t border-sky-200">
                        <span>Estimated Statutory Outflow:</span>
                        <span>{formatINR(sroCalc.totalOutflow)}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href="https://kaveri.karnataka.gov.in/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-2 px-2.5 rounded-lg bg-[#0288D1] text-white text-[11px] font-bold flex items-center justify-between"
                      >
                        <span>Kaveri Portal</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href="https://igr.karnataka.gov.in/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-2 px-2.5 rounded-lg border border-[#0288D1] text-[#0277BD] text-[11px] font-bold flex items-center justify-between"
                      >
                        <span>IGR Guidance</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </main>

        {/* 5 Bottom Icon Buttons matching the mobile sketch (image_e8f6f0.jpg) */}
        <nav className="bg-[#EBF7FC] border-t border-[#CFE7F3] px-1 py-1.5 grid grid-cols-5 gap-0.5 shrink-0">
          {[
            { id: 'ecourt', label: 'ecourt', icon: Scale },
            { id: 'all_draft', label: 'All draft', icon: FileText },
            { id: 'efiling', label: 'E-filing', icon: Globe },
            { id: 'citations', label: 'citations of Apex court', icon: BookOpen },
            { id: 'sro_value', label: 'SRO Value', icon: Building2 }
          ].map((btn) => {
            const Icon = btn.icon;
            const active = activeTab === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => setActiveTab(btn.id)}
                className={`flex flex-col items-center justify-center py-1 px-0.5 rounded-lg transition ${
                  active ? 'bg-white text-[#0288D1] shadow-sm font-bold' : 'text-slate-600 hover:bg-white/50'
                }`}
              >
                <span className="w-6 h-5 rounded border border-current flex items-center justify-center mb-0.5">
                  <Icon className="w-3.5 h-3.5" />
                </span>
                <span className="text-[9.5px] leading-tight text-center line-clamp-2">{btn.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Modal: Case Status Lookup */}
        {activeLookupModal && (
          <div className="absolute inset-0 bg-black/40 z-30 flex items-end sm:items-center justify-center p-3">
            <div className="bg-white rounded-2xl w-full p-4 space-y-3 shadow-xl">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-800">Search by {activeLookupModal}</h3>
                <button type="button" onClick={() => setActiveLookupModal(null)}>
                  <X className="w-4 h-4 text-slate-500" />
                </button>
              </div>
              <input
                type="text"
                value={lookupInput}
                onChange={(e) => setLookupInput(e.target.value)}
                placeholder={`Enter ${activeLookupModal}...`}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-xs"
              />
              <button
                type="button"
                onClick={() => runLookup(activeLookupModal)}
                className="w-full py-2 rounded-lg bg-[#0288D1] text-white text-xs font-bold"
              >
                Search Record
              </button>
              {lookupResult && (
                <div className="bg-sky-50 border border-sky-200 rounded-lg p-2.5 text-xs space-y-1">
                  <div className="font-bold text-slate-900">
                    {lookupResult.matchedCase.caseNumber} — {lookupResult.matchedCase.cnr}
                  </div>
                  <div className="text-slate-700">
                    {lookupResult.matchedCase.petitioner} vs. {lookupResult.matchedCase.respondent}
                  </div>
                  <div className="text-[#0277BD] font-semibold">
                    Next Hearing: {formatDisplayDate(lookupResult.matchedCase.nextHearingDate)}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Modal: Add Single or Bulk CNR */}
        {showAddCnrModal && (
          <div className="absolute inset-0 bg-black/40 z-30 flex items-end sm:items-center justify-center p-3">
            <div className="bg-white rounded-2xl w-full p-4 space-y-3 shadow-xl max-h-[85vh] overflow-y-auto">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-800">Add Case / CNR & Client Contact</h3>
                <button type="button" onClick={() => setShowAddCnrModal(false)}>
                  <X className="w-4 h-4 text-slate-500" />
                </button>
              </div>
              <form onSubmit={handleAddSingleCase} className="space-y-2 text-xs">
                <input
                  type="text"
                  value={newCnr}
                  onChange={(e) => setNewCnr(e.target.value)}
                  placeholder="16-digit CNR Number (e.g., KAMY010099112026)"
                  className="w-full border border-slate-300 rounded-lg px-2.5 py-2"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={newCaseNumber}
                    onChange={(e) => setNewCaseNumber(e.target.value)}
                    placeholder="Case No. (e.g., O.S. 301/2026)"
                    className="border border-slate-300 rounded-lg px-2.5 py-2"
                  />
                  <input
                    type="date"
                    value={newNextDate}
                    onChange={(e) => setNewNextDate(e.target.value)}
                    className="border border-slate-300 rounded-lg px-2.5 py-2"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={newClientName}
                    onChange={(e) => setNewClientName(e.target.value)}
                    placeholder="Client Name"
                    className="border border-slate-300 rounded-lg px-2.5 py-2"
                  />
                  <input
                    type="tel"
                    value={newClientPhone}
                    onChange={(e) => setNewClientPhone(e.target.value)}
                    placeholder="Client Phone (10 digits)"
                    className="border border-slate-300 rounded-lg px-2.5 py-2"
                  />
                </div>
                <button type="submit" className="w-full py-2 rounded-lg bg-[#0288D1] text-white font-bold">
                  Save Case to Diary
                </button>
              </form>

              <div className="border-t border-slate-200 pt-2.5 space-y-2 text-xs">
                <div className="font-bold text-slate-700">Bulk Paste CNR Numbers</div>
                <textarea
                  rows={2}
                  value={bulkCnrText}
                  onChange={(e) => setBulkCnrText(e.target.value)}
                  placeholder="Paste multiple CNR numbers separated by comma or new line"
                  className="w-full border border-slate-300 rounded-lg px-2.5 py-2"
                />
                <button
                  type="button"
                  onClick={handleBulkAddCnr}
                  className="w-full py-2 rounded-lg bg-slate-800 text-white font-bold"
                >
                  Import Bulk CNRs
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal: Client Update (WhatsApp / Copy) */}
        {clientUpdateCase && (
          <div className="absolute inset-0 bg-black/40 z-30 flex items-end sm:items-center justify-center p-3">
            <div className="bg-white rounded-2xl w-full p-4 space-y-3 shadow-xl">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-800">Send Client Update</h3>
                <button type="button" onClick={() => setClientUpdateCase(null)}>
                  <X className="w-4 h-4 text-slate-500" />
                </button>
              </div>
              <textarea
                rows={5}
                value={clientMessageText}
                onChange={(e) => setClientMessageText(e.target.value)}
                className="w-full border border-slate-300 rounded-lg p-2.5 text-xs"
              />
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => copyText(clientMessageText, 'client_msg')}
                  className="py-2 rounded-lg border border-slate-300 text-xs font-bold text-slate-700"
                >
                  {copiedId === 'client_msg' ? 'Copied!' : 'Copy Message'}
                </button>
                <button
                  type="button"
                  onClick={sendWhatsApp}
                  className="py-2 rounded-lg bg-emerald-600 text-white text-xs font-bold flex items-center justify-center gap-1"
                >
                  <Send className="w-3.5 h-3.5" /> WhatsApp
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal: Advocate Login, 30-Day Trial & Adjustable Subscription Fee */}
        {showAccountModal && (
          <div className="absolute inset-0 bg-black/40 z-30 flex items-end sm:items-center justify-center p-3">
            <div className="bg-white rounded-2xl w-full p-4 space-y-3 shadow-xl max-h-[85vh] overflow-y-auto">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-800">Advocate Account & Plan</h3>
                <button type="button" onClick={() => setShowAccountModal(false)}>
                  <X className="w-4 h-4 text-slate-500" />
                </button>
              </div>

              <div className="bg-sky-50 border border-sky-200 rounded-xl p-3 text-xs space-y-1">
                <div className="font-bold text-slate-900">{advocate.name}</div>
                <div className="text-slate-600">Enrollment: {advocate.barId} • Phone: {advocate.phone}</div>
                <div className="text-[#0277BD] font-bold pt-1">
                  {advocate.subscribed
                    ? `Active Subscription (₹${advocate.monthlyFee}/month)`
                    : `Free Trial: ${trialDaysRemaining} of ${advocate.trialDays} days remaining`}
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <label className="block font-bold text-slate-700">Advocate Name</label>
                <input
                  type="text"
                  value={advocate.name}
                  onChange={(e) => setAdvocate((prev) => ({ ...prev, name: e.target.value }))}
                  className="w-full border border-slate-300 rounded-lg px-2.5 py-1.5"
                />
                <label className="block font-bold text-slate-700">Mobile Number</label>
                <input
                  type="tel"
                  value={advocate.phone}
                  onChange={(e) => setAdvocate((prev) => ({ ...prev, phone: e.target.value }))}
                  className="w-full border border-slate-300 rounded-lg px-2.5 py-1.5"
                />
              </div>

              <div className="border-t border-slate-200 pt-2.5 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-700">Subscription Settings (Default ₹50/mo)</span>
                  <button
                    type="button"
                    onClick={() => setShowPricingEditor((v) => !v)}
                    className="text-[#0288D1] font-bold"
                  >
                    {showPricingEditor ? 'Done' : 'Edit Price/Trial'}
                  </button>
                </div>

                {showPricingEditor && (
                  <div className="grid grid-cols-2 gap-2 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-600 mb-1">Monthly Fee (₹)</label>
                      <input
                        type="number"
                        value={advocate.monthlyFee}
                        onChange={(e) =>
                          setAdvocate((prev) => ({
                            ...prev,
                            monthlyFee: Math.max(0, Number(e.target.value) || 0)
                          }))
                        }
                        className="w-full border border-slate-300 rounded px-2 py-1 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-600 mb-1">Free Trial Days</label>
                      <input
                        type="number"
                        value={advocate.trialDays}
                        onChange={(e) =>
                          setAdvocate((prev) => ({
                            ...prev,
                            trialDays: Math.max(1, Number(e.target.value) || 30)
                          }))
                        }
                        className="w-full border border-slate-300 rounded px-2 py-1 bg-white"
                      />
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setAdvocate((prev) => ({
                        ...prev,
                        subscribed: !prev.subscribed,
                        forceExpiredPreview: false
                      }))
                    }
                    className="py-2 rounded-lg bg-[#0288D1] text-white font-bold"
                  >
                    {advocate.subscribed ? 'Cancel Plan' : `Pay ₹${advocate.monthlyFee}/mo`}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setAdvocate((prev) => ({
                        ...prev,
                        subscribed: false,
                        forceExpiredPreview: !prev.forceExpiredPreview
                      }))
                    }
                    className="py-2 rounded-lg border border-slate-300 font-bold text-slate-700"
                  >
                    {advocate.forceExpiredPreview ? 'Unlock Preview' : 'Test Trial Expiry'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
