import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  StatusBar,
} from "react-native";

const PERSONAS = [
  {
    id: "C",
    code: "C",
    name: "Clara (Coordinator)",
    role: "Coordinator",
    canMedicate: true,
    isDriver: false,
    largeTextDefault: false,
    summary:
      "You plan the week, fill gaps and call people only when cover is still missing.",
  },
  {
    id: "S",
    code: "S",
    name: "Sam (Student)",
    role: "Student Volunteer",
    canMedicate: true,
    isDriver: false,
    largeTextDefault: false,
    summary:
      "You have changing class hours, so you can choose shifts that fit and arrange swaps when plans move.",
  },
  {
    id: "R",
    code: "R",
    name: "Ritva (Retired)",
    role: "Retired Volunteer",
    canMedicate: true,
    isDriver: false,
    largeTextDefault: true,
    summary:
      "You have a regular Tuesday morning shift and can confirm it with one tap and larger text.",
  },
  {
    id: "D",
    code: "D",
    name: "David (Driver)",
    role: "Volunteer Driver",
    canMedicate: false,
    isDriver: true,
    largeTextDefault: false,
    summary:
      "You drive cats to vet appointments and need the cat, carrier and clinic together.",
  },
  {
    id: "N",
    code: "N",
    name: "Noah (New)",
    role: "New Volunteer",
    canMedicate: false,
    isDriver: false,
    largeTextDefault: false,
    summary:
      "You are learning the shelter routines. Medication shifts will unlock after training.",
  },
];

const INITIAL_SHIFTS = [
  {
    id: "sh-1",
    day: "Tue, Dec 15",
    time: "07:00 – 10:00",
    title: "Morning Feeding & Cleaning",
    category: "Morning",
    requiresMed: false,
    capacity: 2,
    assigned: ["Ritva (Retired)"],
    urgent: false,
    notes: "Standard morning routine + litter check.",
  },
  {
    id: "sh-2",
    day: "Tue, Dec 15",
    time: "17:00 – 19:00",
    title: "Evening Feeding & Pätkä Meds (18:00)",
    category: "Evening",
    requiresMed: true,
    capacity: 1,
    assigned: [],
    urgent: true,
    notes: "Pätkä needs her oral medicine at 18:00.",
  },
  {
    id: "sh-3",
    day: "Wed, Dec 16",
    time: "13:30 – 15:00",
    title: "Vet Trip: Miro Annual Checkup",
    category: "Vet Trip",
    requiresMed: false,
    capacity: 1,
    assigned: ["David (Driver)"],
    urgent: false,
    notes: "Carrier #4 (Hard-shell Blue) • Savonia Vet Clinic, Kauppakatu 18.",
  },
  {
    id: "sh-4",
    day: "Thu, Dec 17",
    time: "17:00 – 19:00",
    title: "Evening Feeding & Solo Med Round",
    category: "Evening",
    requiresMed: true,
    capacity: 1,
    assigned: ["Sam (Student)"],
    urgent: false,
    notes: "Solo evening shift; requires medication certification.",
  },
  {
    id: "sh-5",
    day: "Sat, Dec 19",
    time: "11:00 – 15:00",
    title: "Weekend Adoption Visits",
    category: "Adoption",
    requiresMed: false,
    capacity: 2,
    assigned: ["Clara (Coordinator)"],
    urgent: false,
    notes: "Welcome pre-booked families; keep Miro in quiet room.",
  },
];

const CATS_DATA = [
  {
    id: "cat-1",
    name: "Miro",
    age: "4 yrs • Tabby",
    alertLevel: "HIGH",
    badge: "BITE RISK WHEN LIFTED",
    careNote:
      "Miro bites when picked up. Use towel wrap or coax into carrier with treats; never lift bare-handed.",
    medSchedule: "None currently",
    fosterStatus: "At Shelter (Room B)",
  },
  {
    id: "cat-2",
    name: "Pätkä",
    age: "7 yrs • Calico",
    alertLevel: "MED",
    badge: "MEDICATION AT 18:00",
    careNote:
      "Gentle and calm, loves chin scratches. Needs thyroid tablet hidden in wet food.",
    medSchedule: "18:00 Daily — Certified Volunteers Only",
    fosterStatus: "At Shelter (Room A)",
  },
  {
    id: "cat-3",
    name: "Luna & Kittens (3)",
    age: "6 weeks • Foster",
    alertLevel: "INFO",
    badge: "FOSTERED AT HOME",
    careNote:
      "Kittens gaining weight well; scheduled for first vaccine check next week.",
    medSchedule: "Deworming completed",
    fosterStatus: "Home Foster (Foster Volunteer)",
  },
];

const VET_TRIPS = [
  {
    id: "vet-1",
    date: "Wed, Dec 16 • 13:30",
    catName: "Miro (4 yrs Tabby)",
    handlingWarning:
      "Caution: Bites when picked up — use front-opening hard carrier.",
    carrier: "Carrier #4 — Blue Hard-Shell (Storage Shelf 2)",
    clinicName: "Savonia Small Animal Clinic",
    clinicAddress: "Kauppakatu 18, 78200 Varkaus (Door B)",
    driver: "David (Driver)",
  },
  {
    id: "vet-2",
    date: "Fri, Dec 18 • 10:15",
    catName: "Pätkä (7 yrs Calico)",
    handlingWarning: "Calm traveler; place fleece blanket inside carrier.",
    carrier: "Carrier #1 — Grey Top-Loader (Medical Room)",
    clinicName: "Itä-Suomi Vet Center",
    clinicAddress: "Ahlströminkatu 11, 78250 Varkaus",
    driver: "No driver assigned yet",
  },
];

const INITIAL_SWAPS = [
  {
    id: "sw-1",
    shiftId: "sh-4",
    shiftTitle: "Thu, Dec 17 • Evening Feeding & Solo Med Round (17:00–19:00)",
    fromUser: "Sam (Student)",
    reason: "University lab rescheduled until 18:30",
    requiresMed: true,
    status: "OPEN",
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("SHIFTS"); // SHIFTS | CATS | SWAPS
  const [personaId, setPersonaId] = useState("C");
  const [largeText, setLargeText] = useState(false);
  const [shifts, setShifts] = useState(INITIAL_SHIFTS);
  const [swaps, setSwaps] = useState(INITIAL_SWAPS);
  const [vetTrips, setVetTrips] = useState(VET_TRIPS);
  const [tuesdayConfirmed, setTuesdayConfirmed] = useState(true);
  const [showRoleMenu, setShowRoleMenu] = useState(false);

  const currentPersona =
    PERSONAS.find((p) => p.id === personaId) || PERSONAS[0];
  const scale = largeText ? 1.24 : 1.0;

  const handleSelectPersona = (p) => {
    setPersonaId(p.id);
    setLargeText(p.largeTextDefault);
    if (p.id === "D") {
      setActiveTab("CATS");
    } else {
      setActiveTab("SHIFTS");
    }
  };

  const handleClaimShift = (shift) => {
    if (shift.assigned.includes(currentPersona.name)) {
      Alert.alert(
        "You're already on this shift",
        "You're scheduled for this shift already.",
      );
      return;
    }
    if (shift.assigned.length >= shift.capacity) {
      Alert.alert(
        "This shift is full",
        "The required places are taken. Look at another open shift or offer to swap.",
      );
      return;
    }
    if (shift.requiresMed && !currentPersona.canMedicate) {
      Alert.alert(
        "Medication training needed",
        "You can help with this shift after medication training is approved. Please choose another task for now.",
      );
      return;
    }
    if (
      shift.category === "Vet Trip" &&
      !currentPersona.isDriver &&
      currentPersona.id !== "C"
    ) {
      Alert.alert(
        "Driver approval needed",
        "Only volunteers approved to drive can take car trips.",
      );
      return;
    }

    setShifts((prev) =>
      prev.map((s) =>
        s.id === shift.id
          ? {
              ...s,
              assigned: [...s.assigned, currentPersona.name],
              urgent: false,
            }
          : s,
      ),
    );
    Alert.alert(
      "You're booked",
      `You are scheduled for ${shift.title} on ${shift.day}.`,
    );
  };

  const handleRequestSwap = (shift) => {
    const alreadyOpen = swaps.some(
      (sw) => sw.shiftId === shift.id && sw.status === "OPEN",
    );
    if (alreadyOpen) {
      Alert.alert(
        "Swap already posted",
        "This shift is already waiting for a replacement in the Swap board.",
      );
      return;
    }
    const newSwap = {
      id: `sw-${Date.now()}`,
      shiftId: shift.id,
      shiftTitle: `${shift.day} • ${shift.title} (${shift.time})`,
      fromUser: currentPersona.name,
      reason: "Plans have changed — needs a replacement",
      requiresMed: shift.requiresMed,
      status: "OPEN",
    };
    setSwaps([newSwap, ...swaps]);
    Alert.alert(
      "Swap posted",
      "A volunteer can now see and accept this shift in the Swap board.",
    );
  };

  const handleAcceptSwap = (swap) => {
    if (swap.fromUser === currentPersona.name) {
      Alert.alert(
        "This is your swap",
        "Ask another eligible volunteer to take it, or check back with the coordinator.",
      );
      return;
    }
    if (swap.requiresMed && !currentPersona.canMedicate) {
      Alert.alert(
        "Medication training needed",
        "This shift includes medication. Only an approved medication volunteer can take it.",
      );
      return;
    }

    setShifts((prev) =>
      prev.map((s) =>
        s.id === swap.shiftId
          ? {
              ...s,
              assigned: s.assigned.map((name) =>
                name === swap.fromUser ? currentPersona.name : name,
              ),
            }
          : s,
      ),
    );
    setSwaps((prev) =>
      prev.map((item) =>
        item.id === swap.id
          ? { ...item, status: `TAKEN BY ${currentPersona.name}` }
          : item,
      ),
    );
    Alert.alert("Swap arranged", `You're taking over ${swap.shiftTitle}.`);
  };

  const handleClaimTrip = (trip) => {
    if (currentPersona.id === "C") {
      setVetTrips((prev) =>
        prev.map((item) =>
          item.id === trip.id ? { ...item, driver: currentPersona.name } : item,
        ),
      );
      Alert.alert(
        "Trip assigned",
        `You assigned this trip to ${currentPersona.name}.`,
      );
      return;
    }

    if (currentPersona.id === "N") {
      setVetTrips((prev) =>
        prev.map((item) =>
          item.id === trip.id
            ? { ...item, driver: `Pending approval — ${currentPersona.name}` }
            : item,
        ),
      );
      Alert.alert("Request sent", "Clara can approve you for this vet trip.");
      return;
    }

    setVetTrips((prev) =>
      prev.map((item) =>
        item.id === trip.id ? { ...item, driver: currentPersona.name } : item,
      ),
    );
    Alert.alert("Trip booked", `You are driving ${trip.catName}.`);
  };

  const handleCoordinatorShift = (shift) => {
    const assigned = shift.assigned.length;
    if (assigned === 0) {
      Alert.alert(
        "Assign a volunteer",
        `Choose someone for ${shift.title}. This prototype can show the coordinator's next assignment step.`,
      );
    } else if (assigned < shift.capacity) {
      Alert.alert("Find backup", `Find one more volunteer for ${shift.title}.`);
    } else {
      Alert.alert(
        "Reassign shift",
        `Choose someone else if ${shift.assigned.join(" or ")} cannot attend.`,
      );
    }
  };

  const uncoveredCount = shifts.filter((s) => s.assigned.length === 0).length;
  const backupCount = shifts.filter(
    (s) => s.assigned.length > 0 && s.assigned.length < s.capacity,
  ).length;
  const coveredCount = shifts.filter(
    (s) => s.assigned.length >= s.capacity,
  ).length;
  const openSwapsCount = swaps.filter((sw) => sw.status === "OPEN").length;
  const unassignedTripsCount = vetTrips.filter(
    (trip) =>
      trip.driver.startsWith("No driver") || trip.driver.includes("UNASSIGNED"),
  ).length;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />

      {/* Top Header */}
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <View>
            <Text style={[styles.appTitle, { fontSize: 20 * scale }]}>
              Cat Shelter Shifts
            </Text>
            <Text style={[styles.appSubtitle, { fontSize: 12 * scale }]}>
              40 volunteers • 30 cats • This week's cover
            </Text>
          </View>
          <TouchableOpacity
            style={[
              styles.textToggleBtn,
              largeText && styles.textToggleBtnActive,
            ]}
            onPress={() => setLargeText(!largeText)}
            accessibilityRole="button"
            accessibilityLabel="Make the text larger or smaller"
          >
            <Text
              style={[
                styles.textToggleLabel,
                largeText && styles.textToggleLabelActive,
                { fontSize: 13 * scale },
              ]}
            >
              {largeText ? "Large text: on" : "Large text"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Persona Profile Menu */}
        <TouchableOpacity
          style={styles.profileMenuButton}
          onPress={() => setShowRoleMenu((visible) => !visible)}
          accessibilityRole="button"
          accessibilityLabel="Change volunteer profile"
        >
          <View>
            <Text style={[styles.profileName, { fontSize: 13 * scale }]}>
              {currentPersona.name.split(" (")[0]}
            </Text>
            <Text style={[styles.profileSummary, { fontSize: 11.5 * scale }]}>
              {currentPersona.role}
            </Text>
          </View>
          <Text style={styles.profileChevron}>{showRoleMenu ? "▲" : "▼"}</Text>
        </TouchableOpacity>

        {showRoleMenu && (
          <View style={styles.profileMenu}>
            {PERSONAS.map((p) => (
              <TouchableOpacity
                key={p.id}
                style={[
                  styles.profileOption,
                  p.id === personaId && styles.profileOptionActive,
                ]}
                onPress={() => {
                  handleSelectPersona(p);
                  setShowRoleMenu(false);
                }}
              >
                <Text
                  style={[styles.profileOptionText, { fontSize: 12.5 * scale }]}
                >
                  {p.role}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      {/* Main Content Area */}
      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
      >
        {activeTab === "SHIFTS" && (
          <View>
            {/* Coordinator / General Early Warning Banner */}
            <View style={styles.coverageStrip}>
              <Text
                style={[
                  styles.coverageText,
                  styles.coverageUncovered,
                  { fontSize: 12 * scale },
                ]}
              >
                {uncoveredCount} uncovered
              </Text>
              <Text
                style={[
                  styles.coverageText,
                  styles.coverageBackup,
                  { fontSize: 12 * scale },
                ]}
              >
                {backupCount} need backup
              </Text>
              <Text
                style={[
                  styles.coverageText,
                  styles.coverageCovered,
                  { fontSize: 12 * scale },
                ]}
              >
                {coveredCount} covered
              </Text>
            </View>

            {/* Simplified Tuesday card for Ritva; it replaces the Tuesday shift in the list below. */}
            {currentPersona.id === "R" && (
              <View style={styles.retiredCard}>
                <Text style={[styles.retiredHeading, { fontSize: 17 * scale }]}>
                  Your usual Tuesday morning
                </Text>
                <Text style={[styles.retiredDetail, { fontSize: 14 * scale }]}>
                  Tue, Dec 15 • 07:00–10:00 • Feeding and cleaning
                </Text>
                <TouchableOpacity
                  style={[
                    styles.bigConfirmBtn,
                    tuesdayConfirmed && styles.bigConfirmBtnDone,
                  ]}
                  onPress={() => setTuesdayConfirmed(!tuesdayConfirmed)}
                >
                  <Text
                    style={[styles.bigConfirmText, { fontSize: 15 * scale }]}
                  >
                    {tuesdayConfirmed
                      ? "Confirmed — tap here to cancel"
                      : "Tap to confirm Tuesday"}
                  </Text>
                </TouchableOpacity>
              </View>
            )}

            <Text style={[styles.sectionHeading, { fontSize: 16 * scale }]}>
              Weekly Shift Schedule
            </Text>

            {shifts.map((shift) => {
              const isFull = shift.assigned.length >= shift.capacity;
              const needsBackup = !isFull && shift.assigned.length > 0;
              const isMine = shift.assigned.includes(currentPersona.name);
              const blockedByMed =
                shift.requiresMed && !currentPersona.canMedicate;

              return (
                <View
                  key={shift.id}
                  style={[
                    styles.card,
                    shift.urgent && styles.cardUrgent,
                    isMine && styles.cardMine,
                  ]}
                >
                  <View style={styles.cardTopRow}>
                    <Text style={[styles.cardDay, { fontSize: 12.5 * scale }]}>
                      {shift.day} • {shift.time}
                    </Text>
                    <View
                      style={[
                        styles.statusBadge,
                        isFull
                          ? styles.badgeFull
                          : needsBackup
                            ? styles.badgeBackup
                            : styles.badgeOpen,
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusBadgeText,
                          { fontSize: 11 * scale },
                        ]}
                      >
                        {isFull
                          ? `COVERED (${shift.assigned.length}/${shift.capacity})`
                          : needsBackup
                            ? `NEEDS BACKUP (${shift.assigned.length}/${shift.capacity})`
                            : `OPEN (${shift.assigned.length}/${shift.capacity})`}
                      </Text>
                    </View>
                  </View>

                  <Text style={[styles.cardTitle, { fontSize: 15.5 * scale }]}>
                    {shift.title}
                  </Text>
                  <Text style={[styles.cardNotes, { fontSize: 13 * scale }]}>
                    {shift.notes}
                  </Text>

                  {shift.requiresMed && (
                    <View style={styles.medTag}>
                      <Text
                        style={[styles.medTagText, { fontSize: 11.5 * scale }]}
                      >
                        Requires Medication Certification
                      </Text>
                    </View>
                  )}

                  <Text
                    style={[styles.assignedText, { fontSize: 12.5 * scale }]}
                  >
                    Assigned:{" "}
                    {shift.assigned.length > 0
                      ? shift.assigned.join(", ")
                      : "No one assigned yet"}
                  </Text>

                  <View style={styles.cardActions}>
                    {isMine ? (
                      <TouchableOpacity
                        style={styles.swapBtn}
                        onPress={() => handleRequestSwap(shift)}
                      >
                        <Text
                          style={[styles.swapBtnText, { fontSize: 13 * scale }]}
                        >
                          Ask for a swap
                        </Text>
                      </TouchableOpacity>
                    ) : isFull ? (
                      <View style={styles.disabledBtn}>
                        <Text
                          style={[
                            styles.disabledBtnText,
                            { fontSize: 12.5 * scale },
                          ]}
                        >
                          Full — no more places
                        </Text>
                      </View>
                    ) : blockedByMed ? (
                      <View style={styles.blockedBtn}>
                        <Text
                          style={[
                            styles.blockedBtnText,
                            { fontSize: 12.5 * scale },
                          ]}
                        >
                          Medication training required
                        </Text>
                      </View>
                    ) : (
                      <TouchableOpacity
                        style={styles.claimBtn}
                        onPress={() => handleClaimShift(shift)}
                      >
                        <Text
                          style={[
                            styles.claimBtnText,
                            { fontSize: 13.5 * scale },
                          ]}
                        >
                          Take this shift
                        </Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              );
            })}
          </View>
        )}

        {activeTab === "CATS" && (
          <View>
            {/* Driver-Focused Vet Trip Section */}
            <Text style={[styles.sectionHeading, { fontSize: 16 * scale }]}>
              Vet Trips (Cat • Carrier • Clinic)
            </Text>
            {VET_TRIPS.map((trip) => (
              <View key={trip.id} style={[styles.card, styles.vetCard]}>
                <Text style={[styles.cardDay, { fontSize: 12.5 * scale }]}>
                  {trip.date}
                </Text>
                <Text style={[styles.cardTitle, { fontSize: 15.5 * scale }]}>
                  Cat: {trip.catName}
                </Text>
                <Text style={[styles.vetLine, { fontSize: 13 * scale }]}>
                  <Text style={styles.bold}>Carrier: </Text>
                  {trip.carrier}
                </Text>
                <Text style={[styles.vetLine, { fontSize: 13 * scale }]}>
                  <Text style={styles.bold}>Clinic: </Text>
                  {trip.clinicName} — {trip.clinicAddress}
                </Text>
                <Text style={[styles.vetWarning, { fontSize: 12.5 * scale }]}>
                  {trip.handlingWarning}
                </Text>
                <Text style={[styles.assignedText, { fontSize: 12.5 * scale }]}>
                  Driver: {trip.driver}
                </Text>
              </View>
            ))}

            {/* Digital Cat Care Notes (Replaces Paper Notes at Shelter) */}
            <Text
              style={[
                styles.sectionHeading,
                { fontSize: 16 * scale, marginTop: 12 },
              ]}
            >
              Shelter Cat Care & Safety Notes
            </Text>
            {CATS_DATA.map((cat) => (
              <View key={cat.id} style={styles.card}>
                <View style={styles.cardTopRow}>
                  <Text style={[styles.cardTitle, { fontSize: 15.5 * scale }]}>
                    {cat.name} ({cat.age})
                  </Text>
                  <View
                    style={[
                      styles.statusBadge,
                      cat.alertLevel === "HIGH"
                        ? styles.badgeDanger
                        : cat.alertLevel === "MED"
                          ? styles.badgeMed
                          : styles.badgeOpen,
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusBadgeText,
                        { fontSize: 10.5 * scale },
                      ]}
                    >
                      {cat.badge}
                    </Text>
                  </View>
                </View>
                <Text style={[styles.cardNotes, { fontSize: 13 * scale }]}>
                  {cat.careNote}
                </Text>
                <Text style={[styles.assignedText, { fontSize: 12.5 * scale }]}>
                  Medication: {cat.medSchedule}
                </Text>
                <Text style={[styles.assignedText, { fontSize: 12.5 * scale }]}>
                  Location: {cat.fosterStatus}
                </Text>
              </View>
            ))}
          </View>
        )}

        {activeTab === "SWAPS" && (
          <View>
            <Text style={[styles.sectionHeading, { fontSize: 16 * scale }]}>
              Shift swap board
            </Text>
            <Text style={[styles.helperText, { fontSize: 12.5 * scale }]}>
              Posts and accepted swaps stay here, where everyone can find them.
            </Text>

            {swaps.map((sw) => {
              const isOpen = sw.status === "OPEN";
              return (
                <View key={sw.id} style={styles.card}>
                  <View style={styles.cardTopRow}>
                    <Text style={[styles.cardDay, { fontSize: 12 * scale }]}>
                      Posted by {sw.fromUser}
                    </Text>
                    <View
                      style={[
                        styles.statusBadge,
                        isOpen ? styles.badgeDanger : styles.badgeOpen,
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusBadgeText,
                          { fontSize: 10.5 * scale },
                        ]}
                      >
                        {sw.status}
                      </Text>
                    </View>
                  </View>

                  <Text style={[styles.cardTitle, { fontSize: 15 * scale }]}>
                    {sw.shiftTitle}
                  </Text>
                  <Text style={[styles.cardNotes, { fontSize: 13 * scale }]}>
                    Reason: {sw.reason}
                  </Text>

                  {isOpen && (
                    <TouchableOpacity
                      style={styles.claimBtn}
                      onPress={() => handleAcceptSwap(sw)}
                    >
                      <Text
                        style={[
                          styles.claimBtnText,
                          { fontSize: 13.5 * scale },
                        ]}
                      >
                        Take this swap
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
              );
            })}

            {/* Coordinator Overview Card */}
            <View style={[styles.card, styles.adminCard]}>
              <Text style={[styles.cardTitle, { fontSize: 15 * scale }]}>
                This week's overview
              </Text>
              <Text style={[styles.cardNotes, { fontSize: 13 * scale }]}>
                40 volunteers (students, retired volunteers, drivers and new
                volunteers)
                {"\n"}Shift places needing cover: {uncoveredCount}
                {"\n"}Open swaps: {openSwapsCount}
                {"\n"}New volunteers cannot take medication shifts alone.
              </Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Bottom 3-Tab Navigation Bar */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[
            styles.tabItem,
            activeTab === "SHIFTS" && styles.tabItemActive,
          ]}
          onPress={() => setActiveTab("SHIFTS")}
        >
          <Text
            style={[
              styles.tabLabel,
              activeTab === "SHIFTS" && styles.tabLabelActive,
              { fontSize: 13 * scale },
            ]}
          >
            Shifts ({uncoveredCount} uncovered, {backupCount} backup)
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabItem, activeTab === "CATS" && styles.tabItemActive]}
          onPress={() => setActiveTab("CATS")}
        >
          <Text
            style={[
              styles.tabLabel,
              activeTab === "CATS" && styles.tabLabelActive,
              { fontSize: 13 * scale },
            ]}
          >
            Cats & Vet ({unassignedTripsCount} unassigned trips)
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tabItem,
            activeTab === "SWAPS" && styles.tabItemActive,
          ]}
          onPress={() => setActiveTab("SWAPS")}
        >
          <Text
            style={[
              styles.tabLabel,
              activeTab === "SWAPS" && styles.tabLabelActive,
              { fontSize: 13 * scale },
            ]}
          >
            Swaps ({openSwapsCount})
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  header: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  appTitle: {
    fontWeight: "800",
    color: "#0F172A",
  },
  appSubtitle: {
    color: "#475569",
    marginTop: 2,
  },
  textToggleBtn: {
    backgroundColor: "#E2E8F0",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  textToggleBtnActive: {
    backgroundColor: "#0F172A",
  },
  textToggleLabel: {
    fontWeight: "700",
    color: "#0F172A",
  },
  textToggleLabelActive: {
    color: "#FFFFFF",
  },
  profileMenuButton: {
    backgroundColor: "#F1F5F9",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  profileName: {
    fontWeight: "700",
    color: "#334155",
  },
  profileSummary: {
    color: "#475569",
    marginTop: 2,
  },
  profileChevron: {
    fontSize: 16,
    color: "#334155",
  },
  profileMenu: {
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    marginTop: 8,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  profileOption: {
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  profileOptionActive: {
    backgroundColor: "#F0F9FF",
  },
  profileOptionText: {
    color: "#334155",
    fontWeight: "600",
  },
  personaScroll: {
    marginTop: 10,
  },
  personaChip: {
    backgroundColor: "#F1F5F9",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 20,
    marginRight: 8,
  },
  personaChipActive: {
    backgroundColor: "#0284C7",
    borderColor: "#0284C7",
  },
  personaChipText: {
    fontWeight: "700",
    color: "#334155",
  },
  personaChipTextActive: {
    color: "#FFFFFF",
  },
  roleBanner: {
    marginTop: 10,
    backgroundColor: "#F0F9FF",
    borderLeftWidth: 4,
    borderLeftColor: "#0284C7",
    padding: 8,
    borderRadius: 6,
  },
  roleBannerTitle: {
    fontWeight: "700",
    color: "#0369A1",
  },
  roleBannerSub: {
    color: "#334155",
    marginTop: 2,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 14,
    paddingBottom: 28,
  },
  alertBox: {
    backgroundColor: "#FEF2F2",
    borderWidth: 1,
    borderColor: "#FECACA",
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  alertTitle: {
    fontWeight: "800",
    color: "#B91C1C",
  },
  alertBody: {
    color: "#7F1D1D",
    marginTop: 3,
  },
  retiredCard: {
    backgroundColor: "#FFFBEB",
    borderWidth: 2,
    borderColor: "#D97706",
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
  },
  retiredHeading: {
    fontWeight: "800",
    color: "#92400E",
  },
  retiredDetail: {
    color: "#1E293B",
    marginTop: 4,
    marginBottom: 10,
  },
  bigConfirmBtn: {
    backgroundColor: "#D97706",
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  bigConfirmBtnDone: {
    backgroundColor: "#15803D",
  },
  bigConfirmText: {
    color: "#FFFFFF",
    fontWeight: "800",
  },
  sectionHeading: {
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 8,
  },
  helperText: {
    color: "#475569",
    marginBottom: 10,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  cardUrgent: {
    borderColor: "#EF4444",
    borderWidth: 1.5,
  },
  cardMine: {
    borderColor: "#0284C7",
    borderWidth: 1.5,
  },
  vetCard: {
    borderLeftWidth: 4,
    borderLeftColor: "#0D9488",
  },
  adminCard: {
    backgroundColor: "#F8FAFC",
    borderStyle: "dashed",
  },
  cardTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  cardDay: {
    fontWeight: "700",
    color: "#475569",
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeOpen: {
    backgroundColor: "#DCFCE7",
  },
  badgeFull: {
    backgroundColor: "#E2E8F0",
  },
  badgeDanger: {
    backgroundColor: "#FEE2E2",
  },
  badgeMed: {
    backgroundColor: "#FEF3C7",
  },
  badgeBackup: {
    backgroundColor: "#FEF3C7",
  },
  statusBadgeText: {
    fontWeight: "800",
    color: "#0F172A",
  },
  cardTitle: {
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 4,
  },
  cardNotes: {
    color: "#334155",
    marginBottom: 6,
    lineHeight: 19,
  },
  vetLine: {
    color: "#1E293B",
    marginBottom: 3,
  },
  vetWarning: {
    color: "#B45309",
    fontWeight: "700",
    marginTop: 4,
    marginBottom: 4,
  },
  bold: {
    fontWeight: "700",
  },
  medTag: {
    alignSelf: "flex-start",
    backgroundColor: "#FEF3C7",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginBottom: 6,
  },
  medTagText: {
    color: "#92400E",
    fontWeight: "700",
  },
  assignedText: {
    color: "#475569",
    fontWeight: "600",
  },
  cardActions: {
    marginTop: 10,
  },
  claimBtn: {
    backgroundColor: "#0284C7",
    paddingVertical: 11,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 6,
  },
  claimBtnText: {
    color: "#FFFFFF",
    fontWeight: "800",
  },
  swapBtn: {
    backgroundColor: "#F59E0B",
    paddingVertical: 11,
    borderRadius: 8,
    alignItems: "center",
  },
  swapBtnText: {
    color: "#FFFFFF",
    fontWeight: "800",
  },
  disabledBtn: {
    backgroundColor: "#F1F5F9",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  disabledBtnText: {
    color: "#64748B",
    fontWeight: "700",
  },
  blockedBtn: {
    backgroundColor: "#FEF2F2",
    borderWidth: 1,
    borderColor: "#FECACA",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  blockedBtnText: {
    color: "#B91C1C",
    fontWeight: "700",
  },
  tabBar: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#CBD5E1",
  },
  tabItem: {
    flex: 1,
    paddingVertical: 13,
    alignItems: "center",
  },
  tabItemActive: {
    borderTopWidth: 3,
    borderTopColor: "#0284C7",
    backgroundColor: "#F0F9FF",
  },
  tabLabel: {
    fontWeight: "700",
    color: "#64748B",
  },
  tabLabelActive: {
    color: "#0284C7",
  },
  coverageStrip: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#F0F9FF",
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
  },
  coverageText: {
    fontWeight: "700",
  },
  coverageUncovered: {
    color: "#B91C1C",
  },
  coverageBackup: {
    color: "#F59E0B",
  },
  coverageCovered: {
    color: "#15803D",
  },
});
