                                                                                                                                                       
  import { useEffect, useState } from "react";
  import { supabase } from "./supabaseClient";

  const menu = [
    { name: "Overview", icon: "▦" },
    { name: "Members", icon: "♙", table: "members" },
    { name: "Trainers", icon: "♟", table: "trainers" },
    { name: "Classes", icon: "▣", table: "fitness_classes" },
    { name: "Schedules", icon: "▤", table: "class_schedules" },
    { name: "Memberships", icon: "▧", table: "memberships" },
    { name: "Bookings", icon: "▣", table: "bookings" },
    { name: "Workouts", icon: "♥", table: "workout_progress" },
    { name: "Plans", icon: "◈", table: "membership_plans" },
  ]; 

  function getLocalDate() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  const styles = `
  * { box-sizing: border-box; }

  body {
    margin: 0;
    background: #0b0b0f;
    color: #f5f5f5;
    font-family: Arial, sans-serif;
  }

  button { cursor: pointer; font: inherit; }

  input, select {
    width: 100%;
    padding: 13px;
    border-radius: 8px;
    border: 1px solid #39343b;
    background: #101015;
    color: white;
    font-size: 14px;
  }

  input:focus, select:focus {
    outline: 1px solid #ed303b;
  }

  .app {
    display: flex;
    min-height: 100vh;
    background: #0b0b0f;
  }

  .sidebar {
    width: 245px;
    background: #111116;
    border-right: 1px solid #29232a;
    padding: 25px 16px;
    flex-shrink: 0;
  }

  .logo {
    font-size: 23px;
    font-weight: 900;
    margin: 0 0 8px;
  }

  .logo span { color: #ed303b; }

  .tagline {
    color: #777;
    font-size: 11px;
    letter-spacing: 2px;
    margin-bottom: 38px;
  }

  .menu-label {
    color: #666;
    font-size: 10px;
    letter-spacing: 2px;
    margin: 20px 10px 12px;
  }

  .nav {
    display: flex;
    align-items: center;
    gap: 13px;
    width: 100%;
    border: 0;
    background: transparent;
    color: #aaa;
    padding: 13px 12px;
    border-radius: 9px;
    text-align: left;
    margin-bottom: 5px;
  }

  .nav:hover, .nav.active {
    background: #32171c;
    color: white;
  }

  .nav.active { border-left: 3px solid #ed303b; }

  .nav-icon {
    width: 20px;
    color: #ed303b;
    font-size: 17px;
  }

  .main {
    flex: 1;
    min-width: 0;
    padding: 30px;
  }

  .topbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 15px;
    margin-bottom: 32px;
  }

  .eyebrow {
    color: #ed303b;
    font-size: 11px;
    letter-spacing: 2px;
    font-weight: bold;
  }

  h1 { margin: 7px 0; font-size: 28px; }

  .subtitle { color: #888; font-size: 13px; }

  .admin {
    background: #19191f;
    border: 1px solid #302d33;
    padding: 10px 15px;
    border-radius: 10px;
    font-size: 12px;
  }

  .admin strong { color: #ed303b; }

  .grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 16px;
    margin: 25px 0;
  }

  .stat {
    background: #15151b;
    border: 1px solid #29252c;
    border-radius: 13px;
    padding: 20px;
  }

  .stat-title { color: #999; font-size: 12px; }

  .stat-value {
    font-size: 29px;
    font-weight: bold;
    margin-top: 14px;
  }

  .stat-icon { color: #ed303b; font-size: 20px; }

  .panel {
    background: #15151b;
    border: 1px solid #29252c;
    border-radius: 13px;
    padding: 20px;
    margin-top: 20px;
  }

  .panel-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    margin-bottom: 18px;
  }

  .panel h2 { font-size: 16px; margin: 0; }

  .muted { color: #888; font-size: 12px; }

  .table-wrap { overflow-x: auto; }

  table {
    border-collapse: collapse;
    width: 100%;
    min-width: 500px;
    font-size: 12px;
  }

  th {
    text-align: left;
    color: #888;
    padding: 13px 10px;
    border-bottom: 1px solid #333;
  }

  td {
    padding: 14px 10px;
    border-bottom: 1px solid #29252c;
    color: #ddd;
  }

  .empty {
    text-align: center;
    color: #888;
    padding: 30px;
  }

  .status {
    color: #72d99a;
    background: #153122;
    padding: 5px 9px;
    border-radius: 20px;
    font-size: 11px;
  }

  .error {
    color: #ff8585;
    background: #32191c;
    border: 1px solid #663038;
    border-radius: 9px;
    padding: 13px;
    margin: 15px 0;
    font-size: 12px;
  }

  .success {
    color: #72d99a;
    background: #153122;
    border: 1px solid #286342;
    border-radius: 9px;
    padding: 13px;
    margin: 15px 0;
    font-size: 12px;
  }

  .loading { color: #aaa; padding: 25px 0; }

  .refresh {
    background: #ed303b;
    border: 0;
    color: white;
    border-radius: 8px;
    padding: 10px 15px;
    font-size: 12px;
  }

  .refresh:hover { background: #c92230; }

  .refresh:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .form-grid {
    display: grid;
    gap: 14px;
    max-width: 500px;
    margin-top: 20px;
  }

  .member-search {
    max-width: 400px;
    margin-bottom: 12px;
  }

  .member-filter {
    max-width: 200px;
    margin-bottom: 20px;
  }

  .member-edit { min-width: 150px; }

  .secondary {
    background: #29252c;
    border: 1px solid #49434d;
    color: white;
    border-radius: 8px;
    padding: 10px 13px;
    font-size: 12px;
    margin-left: 6px;
  }

  .member-page {
    min-height: 100vh;
    background: #0b0b0f;
    padding: 30px;
    font-family: Arial, sans-serif;
  }

  .member-card {
    max-width: 650px;
    margin: 45px auto;
    padding: 35px;
    background: #15151b;
    border: 1px solid #29252c;
    border-radius: 14px;
  }

  .member-card h1 {
    color: #ed303b;
    font-size: 28px;
  }

  .member-card p {
    color: #aaa;
    line-height: 1.7;
  }

  .member-email {
    color: white !important;
    font-weight: bold;
  }

  @media(max-width: 900px) {
    .sidebar { width: 190px; }
    .main { padding: 20px; }
    .grid { grid-template-columns: repeat(2, minmax(0,1fr)); }
  }

  @media(max-width: 600px) {
    .app { display: block; }
    .sidebar { width: 100%; padding: 15px; }
    .tagline { margin-bottom: 15px; }
    .nav {
      display: inline-flex;
      width: auto;
      margin: 3px;
    }
    .main { padding: 17px; }
    .grid {
      grid-template-columns: repeat(2, minmax(0,1fr));
      gap: 9px;
    }
    .stat { padding: 14px; }
    .stat-value { font-size: 23px; }
    .topbar { align-items: flex-start; }
    .member-page { padding: 15px; }
    .member-card { padding: 22px; margin: 25px auto; }
  }
  `;

  export default function DashboardNew({ onLogout }) {
    const [active, setActive] = useState("Overview");
    const [memberActive, setMemberActive] = useState("Profile");
    const [user, setUser] = useState(null);
    const [profile, setProfile] = useState(null);
    const [data, setData] = useState({});
    const [loading, setLoading] = useState(true);
    const [memberDetails, setMemberDetails] = useState(null);
    const [memberMemberships, setMemberMemberships] = useState([]);
    const [memberSchedules, setMemberSchedules] = useState([]);
    const [memberBookings, setMemberBookings] = useState([]);
    const [memberWorkouts, setMemberWorkouts] = useState([]);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [searchMember, setSearchMember] = useState("");
    const [memberStatusFilter, setMemberStatusFilter] = useState("all");
    const [editingMember, setEditingMember] = useState(null);
    const [editContact, setEditContact] = useState("");
    const [showAddMember, setShowAddMember] = useState(false);
    const [newMemberName, setNewMemberName] = useState("");
    const [newMemberEmail, setNewMemberEmail] = useState("");
    const [newMemberContact, setNewMemberContact] = useState("");

    const [planName, setPlanName] = useState("");
    const [planDuration, setPlanDuration] = useState("");
    const [planPrice, setPlanPrice] = useState("");

    const [enrollMemberId, setEnrollMemberId] = useState("");
    const [enrollPlanId, setEnrollPlanId] = useState("");
    const [enrollStartDate, setEnrollStartDate] = useState(getLocalDate);

    const [showTrainerForm, setShowTrainerForm] = useState(false);
    const [editingTrainer, setEditingTrainer] = useState(null);
    const [trainerName, setTrainerName] = useState("");
    const [trainerEmail, setTrainerEmail] = useState("");
    const [trainerContact, setTrainerContact] = useState("");
    const [trainerSpecialization, setTrainerSpecialization] = useState("");
    const [showClassForm, setShowClassForm] = useState(false);
    const [editingClass, setEditingClass] = useState(null);
    const [className, setClassName] = useState("");
    const [classDescription, setClassDescription] = useState("");
    const [classDifficulty, setClassDifficulty] = useState("Beginner");
    const [showScheduleForm, setShowScheduleForm] = useState(false);
    const [editingSchedule, setEditingSchedule] = useState(null);
    const [scheduleClassId, setScheduleClassId] = useState("");
    const [scheduleTrainerId, setScheduleTrainerId] = useState("");
    const [scheduleDate, setScheduleDate] = useState("");
    const [scheduleStartTime, setScheduleStartTime] = useState("");
    const [scheduleEndTime, setScheduleEndTime] = useState("");
    const [scheduleCapacity, setScheduleCapacity] = useState("20");
    const [showWorkoutForm, setShowWorkoutForm] = useState(false);
    const [workoutMemberId, setWorkoutMemberId] = useState("");
    const [workoutType, setWorkoutType] = useState("");
    const [workoutWeight, setWorkoutWeight] = useState("");
    const [workoutDuration, setWorkoutDuration] = useState("");
    const [workoutDate, setWorkoutDate] = useState(getLocalDate());
    const [workoutNotes, setWorkoutNotes] = useState("");

    async function handleLogout() {
      if (onLogout) {
        await onLogout();
        return;
      }

      const { error } = await supabase.auth.signOut();

      if (error) {
        setError("Logout failed: " + error.message);
      }
    }

    async function bookClass(schedule) {
    setError("");
    setSuccess("");

    if (!memberDetails?.id) {
      setError("Member information is unavailable.");
      return;
    }

    if (schedule.schedule_date < getLocalDate()) {
      setError("Hindi na puwedeng mag-book sa nakaraang schedule.");
      return;
    }

    if (memberBookings.some((booking) => booking.schedule_id === schedule.id)) {
      setError("Naka-book ka na sa schedule na ito.");
      return;
    }

    setSaving(true);

    try {
      const { error: bookingError } = await supabase
        .from("bookings")
        .insert({
          member_id: memberDetails.id,
          schedule_id: schedule.id,
        });

      if (bookingError) {
        if (bookingError.code === "23505") {
          throw new Error("Naka-book ka na sa schedule na ito.");
        }
        throw bookingError;
      }

      setSuccess("Class booking submitted! Status: pending.");
      await loadDashboard();
    } catch (err) {
      setError(err.message || "Hindi naisumite ang booking.");
    } finally {
      setSaving(false);
    }
  }

    async function loadDashboard() {
      setLoading(true);
      setError("");
      setProfile(null);
      setData({});

      try {
        const { data: authData, error: authError } =
          await supabase.auth.getUser();

        if (authError) throw authError;

        if (!authData.user) {
          throw new Error("Walang naka-login na account. Mag-login muna.");
        }

        setUser(authData.user);

        const { data: profileData, error: profileError } =
          await supabase
            .from("profiles")
            .select("*")
            .eq("id", authData.user.id)
            .maybeSingle();

        if (profileError) throw profileError;

        if (!profileData) {
          throw new Error("Walang profile na makita para sa account na ito.");
        }

        setProfile(profileData);

        // MEMBER: Huwag i-load ang admin tables.
        if (profileData.role === "member") {
    const { data: memberData, error: memberError } =
      await supabase
        .from("members")
        .select("*")
        .eq("profile_id", authData.user.id)
        .maybeSingle();

    if (memberError) throw memberError;

    setMemberDetails(memberData);

    if (!memberData) {
      setMemberMemberships([]);
      setMemberSchedules([]);
      setMemberBookings([]);
      setMemberWorkouts([]);
      return;
    }

    const { data: membershipsData, error: membershipsError } =
      await supabase
        .from("memberships")
        .select("*")
        .eq("member_id", memberData.id);

    if (membershipsError) throw membershipsError;

    const { data: plansData, error: plansError } =
    await supabase
      .from("membership_plans")
      .select("*");

  if (plansError) throw plansError;

  const updatedMemberships = (membershipsData || []).map(
    (membership) => ({
      ...membership,
      plan_name:
        plansData?.find((plan) => plan.id === membership.plan_id)
          ?.plan_name || "Unknown Plan",
    })
  );

  setMemberMemberships(updatedMemberships);
  const { data: schedulesData, error: schedulesError } =
    await supabase
      .from("class_schedules")
      .select("*")
      .order("schedule_date", { ascending: true });

  if (schedulesError) throw schedulesError;

  const { data: classesData, error: classesError } =
    await supabase.from("fitness_classes").select("*");

  if (classesError) throw classesError;

  const { data: trainersData, error: trainersError } =
    await supabase.from("trainers").select("*");

  if (trainersError) throw trainersError;

  const updatedSchedules = (schedulesData || []).map(
    (schedule) => ({
      ...schedule,
      class_name:
        classesData?.find((item) => item.id === schedule.class_id)
          ?.class_name || "Unknown Class",
      trainer_name:
        trainersData?.find((item) => item.id === schedule.trainer_id)
          ?.full_name || "No Trainer",
    })
  );

  setMemberSchedules(updatedSchedules);
  const { data: bookingsData, error: bookingsError } =
    await supabase
      .from("bookings")
      .select("*")
      .eq("member_id", memberData.id)
      .order("booking_date", { ascending: false });

  if (bookingsError) throw bookingsError;

  const updatedBookings = (bookingsData || []).map((booking) => {
    const schedule = updatedSchedules.find(
      (item) => item.id === booking.schedule_id
    );

    return {
      ...booking,
      class_name: schedule?.class_name || "Unknown Class",
      schedule_date: schedule?.schedule_date || "N/A",
    };
  });

  setMemberBookings(updatedBookings);
  const { data: workoutsData, error: workoutsError } =
    await supabase
      .from("workout_progress")
      .select("*")
      .eq("member_id", memberData.id)
      .order("workout_date", { ascending: false });

  if (workoutsError) throw workoutsError;

  setMemberWorkouts(workoutsData || []);
    return;
  }

        if (profileData.role !== "admin") {
          throw new Error("Walang pahintulot ang account na ito.");
        }

        const [results, { data: profiles, error: profilesError }] =
          await Promise.all([
            Promise.all(
              menu
                .filter((item) => item.table)
                .map(async (item) => {
                  const { data: rows, error: tableError } =
                    await supabase
                      .from(item.table)
                      .select("*")
                      .order("id", { ascending: true });

                  return {
                    table: item.table,
                    rows: rows || [],
                    error: tableError,
                  };
                })
            ),
            supabase
              .from("profiles")
              .select("id, full_name, email, contact_number"),
          ]);

        if (profilesError) throw profilesError;

        const newData = {};
        const failed = [];

        results.forEach((result) => {
          newData[result.table] = result.rows;

          if (result.error) {
            failed.push(result.table + ": " + result.error.message);
          }
        });

        newData.members = (newData.members || []).map((member) => {
          const memberProfile = profiles.find(
            (item) => item.id === member.profile_id
          );

          return {
            ...member,
            full_name: memberProfile?.full_name || "Unknown Member",
            email: memberProfile?.email || "",
            contact_number: memberProfile?.contact_number || "",
          };
        });

        setData(newData);

        if (failed.length) {
          setError(
            "May tables na hindi mabasa: " + failed.join(" | ")
          );
        }
      } catch (err) {
        setError(err.message || "Hindi ma-load ang dashboard.");
      } finally {
        setLoading(false);
      }
    }

    async function addMembershipPlan(e) {
      e.preventDefault();
      setError("");
      setSuccess("");

      if (
        !planName.trim() ||
        Number(planDuration) <= 0 ||
        planPrice === "" ||
        Number(planPrice) < 0
      ) {
        setError("Pakilagay nang tama ang lahat ng plan details.");
        return;
      }

      setSaving(true);

      try {
        const { error: insertError } = await supabase
          .from("membership_plans")
          .insert({
            plan_name: planName.trim(),
            duration_days: Number(planDuration),
            price: Number(planPrice),
          });

        if (insertError) throw insertError;

        setPlanName("");
        setPlanDuration("");
        setPlanPrice("");

        setSuccess("Membership Plan successfully saved!");
        await loadDashboard();
      } catch (err) {
        setError(err.message || "Hindi na-save ang Membership Plan.");
      } finally {
        setSaving(false);
      }
    }

    async function enrollMember(e) {
      e.preventDefault();
      setError("");
      setSuccess("");

      if (!enrollMemberId || !enrollPlanId || !enrollStartDate) {
        setError("Please complete all enrollment details.");
        return;
      }

      setSaving(true);

      try {
        const { error: enrollError } = await supabase.rpc(
          "create_membership",
          {
            p_member_id: Number(enrollMemberId),
            p_plan_id: Number(enrollPlanId),
            p_start_date: enrollStartDate,
          }
        );

        if (enrollError) throw enrollError;

        setEnrollMemberId("");
        setEnrollPlanId("");
        setEnrollStartDate(getLocalDate());

        setSuccess("Membership successfully enrolled!");
        await loadDashboard();
      } catch (err) {
        setError(err.message || "Membership enrollment failed.");
      } finally {
        setSaving(false);
      }
    }

    async function saveMemberContact(member) {
      setError("");
      setSuccess("");
      setSaving(true);

      try {
        const { error: updateError } = await supabase
          .from("profiles")
          .update({
            contact_number: editContact.trim() || null,
          })
          .eq("id", member.profile_id);

        if (updateError) throw updateError;

        setEditingMember(null);
        setEditContact("");
        setSuccess("Member contact number successfully updated!");

        await loadDashboard();
      } catch (err) {
        setError(err.message || "Hindi ma-update ang contact number.");
      } finally {
        setSaving(false);
      }
    }

    async function addMember(e) {
      e.preventDefault();
      setError("");
      setSuccess("");

      const fullName = newMemberName.trim();
      const email = newMemberEmail.trim().toLowerCase();
      const contactNumber = newMemberContact.trim();

      if (!fullName || !email) {
        setError("Please enter the member's full name and email.");
        return;
      }

      setSaving(true);

      try {
        const { data: inviteData, error: inviteError } =
          await supabase.functions.invoke("invite-member", {
            body: {
              full_name: fullName,
              email,
              contact_number: contactNumber,
            },
          });

        if (inviteError) throw inviteError;

        if (inviteData?.error) {
          throw new Error(inviteData.error);
        }

        setNewMemberName("");
        setNewMemberEmail("");
        setNewMemberContact("");
        setShowAddMember(false);

        if (inviteData?.warning) {
          setSuccess(
            inviteData.message + " Contact number warning: " + inviteData.warning
          );
        } else {
          setSuccess(
            inviteData?.message || "Member invitation sent successfully!"
          );
        }

        await loadDashboard();
      } catch (err) {
        setError(err.message || "Hindi naipadala ang member invitation.");
      } finally {
        setSaving(false);
      }
    }

    async function saveTrainer(e) {
      e.preventDefault();
      setError("");
      setSuccess("");

      const fullName = trainerName.trim();
      const email = trainerEmail.trim().toLowerCase();
      const contactNumber = trainerContact.trim();
      const specialization = trainerSpecialization.trim();

      if (!fullName || !email || !specialization) {
        setError("Please complete the trainer name, email, and specialization.");
        return;
      }

      setSaving(true);

      try {
        const trainerDetails = {
          full_name: fullName,
          email,
          contact_number: contactNumber || null,
          specialization,
        };

        const query = editingTrainer
          ? supabase.from("trainers").update(trainerDetails).eq("id", editingTrainer)
          : supabase.from("trainers").insert(trainerDetails);

        const { error: trainerError } = await query;
        if (trainerError) throw trainerError;

        setShowTrainerForm(false);
        setEditingTrainer(null);
        setTrainerName("");
        setTrainerEmail("");
        setTrainerContact("");
        setTrainerSpecialization("");
        setSuccess(editingTrainer ? "Trainer successfully updated!" : "Trainer successfully added!");
        await loadDashboard();
      } catch (err) {
        setError(err.message || "Unable to save trainer.");
      } finally {
        setSaving(false);
      }
    }

    function startEditTrainer(trainer) {
      setEditingTrainer(trainer.id);
      setTrainerName(trainer.full_name || "");
      setTrainerEmail(trainer.email || "");
      setTrainerContact(trainer.contact_number || "");
      setTrainerSpecialization(trainer.specialization || "");
      setShowTrainerForm(true);
      setError("");
      setSuccess("");
    }

    async function deleteTrainer(trainer) {
      const confirmed = window.confirm(
        `Delete trainer "${trainer.full_name}"? This action cannot be undone.`
      );
      if (!confirmed) return;

      setError("");
      setSuccess("");
      setSaving(true);

      try {
        const { error: deleteError } = await supabase
          .from("trainers")
          .delete()
          .eq("id", trainer.id);

        if (deleteError) throw deleteError;

        setSuccess("Trainer successfully deleted!");
        await loadDashboard();
      } catch (err) {
        setError(err.message || "Unable to delete trainer.");
      } finally {
        setSaving(false);
      }
    }
      async function saveClass(e) {
      e.preventDefault();
      setError("");
      setSuccess("");

      const name = className.trim();
      const description = classDescription.trim();

      if (!name || !description) {
        setError("Please complete all class details.");
        return;
      }

      setSaving(true);

      try {
        const classDetails = {
          class_name: name,
          description,
          difficulty_level: classDifficulty,
        };

        const query = editingClass
          ? supabase.from("fitness_classes").update(classDetails).eq("id", editingClass)
          : supabase.from("fitness_classes").insert(classDetails);

        const { error: classError } = await query;
        if (classError) throw classError;

        setShowClassForm(false);
        setEditingClass(null);
        setClassName("");
        setClassDescription("");
        setClassDifficulty("Beginner");
        setSuccess(editingClass ? "Class successfully updated!" : "Class successfully added!");
        await loadDashboard();
      } catch (err) {
        setError(err.message || "Unable to save class.");
      } finally {
        setSaving(false);
      }
    }

    function startEditClass(gymClass) {
      setEditingClass(gymClass.id);
      setClassName(gymClass.class_name || "");
      setClassDescription(gymClass.description || "");
      setClassDifficulty(gymClass.difficulty_level || "Beginner");
      setShowClassForm(true);
      setError("");
      setSuccess("");
    }

    async function deleteClass(gymClass) {
      const confirmed = window.confirm(
        `Delete class "${gymClass.class_name}"? This action cannot be undone.`
      );
      if (!confirmed) return;

      setError("");
      setSuccess("");
      setSaving(true);

      try {
        const { error: deleteError } = await supabase
          .from("fitness_classes")
          .delete()
          .eq("id", gymClass.id);

        if (deleteError) throw deleteError;

        setSuccess("Class successfully deleted!");
        await loadDashboard();
      } catch (err) {
        setError(err.message || "Unable to delete class.");
      } finally {
        setSaving(false);
      }
    }
      async function saveSchedule(e) {
      e.preventDefault();
      setError("");
      setSuccess("");

      if (
        !scheduleClassId ||
        !scheduleTrainerId ||
        !scheduleDate ||
        !scheduleStartTime ||
        !scheduleEndTime ||
        Number(scheduleCapacity) <= 0
      ) {
        setError("Please complete all schedule details.");
        return;
      }

      if (scheduleStartTime >= scheduleEndTime) {
        setError("End time must be later than start time.");
        return;
      }

      setSaving(true);

      try {
        const scheduleDetails = {
          class_id: scheduleClassId,
          trainer_id: scheduleTrainerId,
          schedule_date: scheduleDate,
          start_time: scheduleStartTime,
          end_time: scheduleEndTime,
          capacity: Number(scheduleCapacity),
        };

        const query = editingSchedule
          ? supabase
              .from("class_schedules")
              .update(scheduleDetails)
              .eq("id", editingSchedule)
          : supabase.from("class_schedules").insert(scheduleDetails);

        const { error: scheduleError } = await query;
        if (scheduleError) throw scheduleError;

        setShowScheduleForm(false);
        setEditingSchedule(null);
        setScheduleClassId("");
        setScheduleTrainerId("");
        setScheduleDate("");
        setScheduleStartTime("");
        setScheduleEndTime("");
        setScheduleCapacity("20");

        setSuccess(
          editingSchedule
            ? "Schedule successfully updated!"
            : "Schedule successfully added!"
        );

        await loadDashboard();
      } catch (err) {
        setError(err.message || "Unable to save schedule.");
      } finally {
        setSaving(false);
      }
    }

    function startEditSchedule(schedule) {
      setEditingSchedule(schedule.id);
      setScheduleClassId(String(schedule.class_id || ""));
      setScheduleTrainerId(String(schedule.trainer_id || ""));
      setScheduleDate(schedule.schedule_date || "");
      setScheduleStartTime(schedule.start_time || "");
      setScheduleEndTime(schedule.end_time || "");
      setScheduleCapacity(String(schedule.capacity || 20));
      setShowScheduleForm(true);
      setError("");
      setSuccess("");
    }

    

async function deleteSchedule(schedule) {
  const confirmed = window.confirm(
    `Delete this schedule and all its related bookings?\n\n` +
    `Schedule ID: ${schedule.id}\n\n` +
    `All bookings connected to this schedule will also be deleted.`
  );

  if (!confirmed) return;

  setError("");
  setSuccess("");
  setSaving(true);

  try {
    const { data, error: deleteError } = await supabase.rpc(
      "delete_schedule_with_bookings",
      {
        p_schedule_id: schedule.id,
      }
    );

    if (deleteError) throw deleteError;

    setSuccess(
      `Schedule and ${data.deleted_bookings} related booking(s) successfully deleted!`
    );

    await loadDashboard();
  } catch (err) {
    setError(err.message || "Unable to delete schedule.");
  } finally {
    setSaving(false);
  }
}

async function saveWorkout(e) {
  e.preventDefault();
  setError("");
  setSuccess("");

  if (!workoutMemberId || !workoutType.trim() || !workoutDate) {
    setError("Please complete the member, workout type, and workout date.");
    return;
  }

  if (workoutWeight !== "" && Number(workoutWeight) < 0) {
    setError("Weight cannot be negative.");
    return;
  }

  if (workoutDuration !== "" && Number(workoutDuration) <= 0) {
    setError("Duration must be greater than zero.");
    return;
  }

  setSaving(true);

  try {
    const workoutDetails = {
      member_id: Number(workoutMemberId),
      workout_type: workoutType.trim(),
      weight_kg: workoutWeight === "" ? null : Number(workoutWeight),
      duration_minutes: workoutDuration === "" ? null : Number(workoutDuration),
      workout_date: workoutDate,
      notes: workoutNotes.trim() || null,
    };

    const { error: workoutError } = await supabase
      .from("workout_progress")
      .insert(workoutDetails);

    if (workoutError) throw workoutError;

    setWorkoutMemberId("");
    setWorkoutType("");
    setWorkoutWeight("");
    setWorkoutDuration("");
    setWorkoutDate(getLocalDate());
    setWorkoutNotes("");
    setShowWorkoutForm(false);

    setSuccess("Workout successfully saved!");
    await loadDashboard();
  } catch (err) {
    setError(err.message || "Unable to save workout.");
  } finally {
    setSaving(false);
  }
}


    useEffect(() => {
      loadDashboard();
    }, []);

    const selectedMenu = menu.find(
      (item) => item.name === active
    );

    const selectedRows = selectedMenu?.table
      ? data[selectedMenu.table] || []
      : [];

    const filteredMembers = (data.members || []).filter((member) => {
      const search = searchMember.toLowerCase();

      const matchesSearch =
        String(member.full_name || "").toLowerCase().includes(search) ||
        String(member.email || "").toLowerCase().includes(search) ||
        String(member.contact_number || "").toLowerCase().includes(search);

      const matchesStatus =
        memberStatusFilter === "all" ||
        String(member.status || "").toLowerCase() === memberStatusFilter;

      return matchesSearch && matchesStatus;
    });

    const stats = [
      {
        title: "Total Members",
        value: data.members?.length ?? 0,
        icon: "♙",
      },
      {
        title: "Total Trainers",
        value: data.trainers?.length ?? 0,
        icon: "♟",
      },
      {
        title: "Fitness Classes",
        value: data.fitness_classes?.length ?? 0,
        icon: "▣",
      },
      {
        title: "Bookings",
        value: data.bookings?.length ?? 0,
        icon: "▤",
      },
    ];

    // LOADING SCREEN
    if (loading) {
      return (
        <>
          <style>{styles}</style>
          <div className="loading" style={{ padding: 40 }}>
            Loading FitTrack...
          </div>
        </>
      );
    }

    // PROFILE ERROR SCREEN
    if (!profile) {
      return (
        <>
          <style>{styles}</style>
          <div className="member-page">
            <section className="member-card">
              <div className="eyebrow">FITTRACK ACCOUNT</div>
              <h1>Unable to load account</h1>
              <div className="error">
                {error || "Hindi ma-load ang account profile."}
              </div>
              <button className="refresh" onClick={loadDashboard}>
                Try Again
              </button>
              <button
                className="secondary"
                onClick={handleLogout}
              >
                Logout
              </button>
            </section>
          </div>
        </>
      );
    }

    // MEMBER VIEW
    // MEMBER VIEW
  if (profile.role === "member") {
    const memberMenu = [
      { name: "Profile", icon: "♙" },
      { name: "Membership", icon: "▧" },
      { name: "Class Schedules", icon: "▤" },
      { name: "My Bookings", icon: "▣" },
      { name: "Workout Progress", icon: "♥" },
    ];

    return (
      <>
        <style>{styles}</style>

        <div className="app">
          <aside className="sidebar">
            <div className="logo">
              FIT<span>TRACK</span>
            </div>

            <div className="tagline">GYM MANAGEMENT SYSTEM</div>
            <div className="menu-label">MEMBER MENU</div>

            {memberMenu.map((item) => (
              <button
                key={item.name}
                className={`nav ${
                  memberActive === item.name ? "active" : ""
                }`}
                onClick={() => setMemberActive(item.name)}
              >
                <span className="nav-icon">{item.icon}</span>
                {item.name}
              </button>
            ))}

            <div className="menu-label">ACCOUNT</div>

            <div style={{ padding: 10 }}>
              <button
                className="refresh"
                type="button"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          </aside>

          <main className="main">
            <header className="topbar">
              <div>
                <div className="eyebrow">FITTRACK MEMBER PORTAL</div>
                <h1>{memberActive}</h1>
                <div className="subtitle">
                  View your gym information and activity.
                </div>
              </div>

              <div className="admin">
                <strong>● MEMBER</strong>
                <br />
                {profile.full_name || user?.email || "Gym Member"}
              </div>
            </header>

            {error && <div className="error">{error}</div>}
            {success && <div className="success">{success}</div>}

            {memberActive === "Profile" ? (
              <section className="panel">
                <h2>My Profile</h2>

                <p>
                  <strong>Full Name:</strong>{" "}
                  {profile.full_name || "—"}
                </p>

                <p>
                  <strong>Email:</strong>{" "}
                  {profile.email || user?.email || "—"}
                </p>

                <p>
                  <strong>Contact Number:</strong>{" "}
                  {profile.contact_number || "Not provided"}
                </p>

                <p>
                  <strong>Join Date:</strong>{" "}
                  {memberDetails?.join_date || "—"}
                </p>

                <p>
                  <strong>Member Status:</strong>{" "}
                  {memberDetails?.status || "—"}
                </p>
              </section>
            ) : memberActive === "Membership" ? (
              <section className="panel">
                <div className="panel-head">
                  <h2>My Membership</h2>
                </div>

                {memberMemberships.length === 0 ? (
                  <div className="empty">
                    No membership records found.
                  </div>
                ) : (
                  <div className="table-wrap">
                    <table>
                      <thead>
                        <tr>
                          <th>PLAN</th>
                          <th>START DATE</th>
                          <th>END DATE</th>
                          <th>STATUS</th>
                        </tr>
                      </thead>

                      <tbody>
                        {memberMemberships.map((item) => (
                          <tr key={item.id}>
                            <td>{item.plan_name}</td>
                            <td>{item.start_date}</td>
                            <td>{item.end_date}</td>
                            <td>
                              <span className="status">
                                {item.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ) : memberActive === "Class Schedules" ? (
              <section className="panel">
                <div className="panel-head">
                  <h2>Class Schedules</h2>
                </div>

                {memberSchedules.length === 0 ? (
                  <div className="empty">
                    No class schedules available.
                  </div>
                ) : (
                  <div className="table-wrap">
                    <table>
                      <thead>
                        <tr>
                          <th>CLASS</th>
                          <th>TRAINER</th>
                          <th>DATE</th>
                          <th>START</th>
                          <th>END</th>
                          <th>CAPACITY</th>
                          <th>ACTION</th>
                        </tr>
                      </thead>

                      <tbody>
                        {memberSchedules.map((item) => (
                          <tr key={item.id}>
                            <td>{item.class_name}</td>
                            <td>{item.trainer_name}</td>
                            <td>{item.schedule_date}</td>
                            <td>{item.start_time}</td>
                            <td>{item.end_time}</td>
                            <td>{item.capacity}</td>
                            <td>
    {memberBookings.some((booking) => booking.schedule_id === item.id) ? (
      <span>Booked</span>
    ) : (
      <button
        type="button"
        disabled={saving || item.schedule_date < getLocalDate()}
        onClick={() => bookClass(item)}
      >
        {saving ? "Booking..." : "Book Class"}
      </button>
    )}
  </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ) : memberActive === "My Bookings" ? (
              <section className="panel">
                <div className="panel-head">
                  <h2>My Bookings</h2>
                </div>

                {memberBookings.length === 0 ? (
                  <div className="empty">
                    You have no bookings yet.
                  </div>
                ) : (
                  <div className="table-wrap">
                    <table>
                      <thead>
                        <tr>
                          <th>CLASS</th>
                          <th>CLASS DATE</th>
                          <th>BOOKING DATE</th>
                          <th>STATUS</th>
                        </tr>
                      </thead>

                      <tbody>
                        {memberBookings.map((item) => (
                          <tr key={item.id}>
                            <td>{item.class_name}</td>
                            <td>{item.schedule_date}</td>
                            <td>{item.booking_date}</td>
                            <td>
                              <span className="status">
                                {item.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ) : (
              <section className="panel">
                <div className="panel-head">
                  <h2>Workout Progress</h2>
                </div>

                {memberWorkouts.length === 0 ? (
                  <div className="empty">
                    No workout progress records found.
                  </div>
                ) : (
                  <div className="table-wrap">
                    <table>
                      <thead>
                        <tr>
                          <th>WORKOUT</th>
                          <th>WEIGHT (KG)</th>
                          <th>DURATION (MIN)</th>
                          <th>DATE</th>
                          <th>NOTES</th>
                        </tr>
                      </thead>

                      <tbody>
                        {memberWorkouts.map((item) => (
                          <tr key={item.id}>
                            <td>{item.workout_type}</td>
                            <td>{item.weight_kg ?? "—"}</td>
                            <td>{item.duration_minutes ?? "—"}</td>
                            <td>{item.workout_date}</td>
                            <td>{item.notes || "—"}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            )}
          </main>
        </div>
      </>
    );
  }

    // OTHER ROLE: ACCESS DENIED
    if (profile.role !== "admin") {
      return (
        <>
          <style>{styles}</style>
          <div className="member-page">
            <section className="member-card">
              <div className="eyebrow">FITTRACK ACCOUNT</div>
              <h1>Access Restricted</h1>
              <p>
                Walang pahintulot ang account na ito na buksan
                ang Admin Dashboard.
              </p>
              <button
                className="refresh"
                type="button"
                onClick={handleLogout}
              >
                Logout
              </button>
            </section>
          </div>
        </>
      );
    }

    // ADMIN DASHBOARD
    return (
      <>
        <style>{styles}</style>

        <div className="app">
          <aside className="sidebar">
            <div className="logo">
              FIT<span>TRACK</span>
            </div>

            <div className="tagline">
              GYM MANAGEMENT SYSTEM
            </div>

            <div className="menu-label">MAIN MENU</div>

            {menu.map((item) => (
              <button
                key={item.name}
                className={`nav ${active === item.name ? "active" : ""}`}
                onClick={() => {
                  setActive(item.name);
                  setError("");
                  setSuccess("");
                }}
              >
                <span className="nav-icon">{item.icon}</span>
                {item.name}
              </button>
            ))}

            <div className="menu-label">ACCOUNT</div>

            <div style={{ padding: 10 }}>
              <div className="muted" style={{ marginBottom: 12 }}>
                Administrator
              </div>

              <button
                className="refresh"
                type="button"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          </aside>

          <main className="main">
            <header className="topbar">
              <div>
                <div className="eyebrow">FITTRACK ADMIN PANEL</div>
                <h1>{active}</h1>
                <div className="subtitle">
                  Manage your gym operations in one place.
                </div>
              </div>

              <div className="admin">
                <strong>● ADMIN</strong>
                <br />
                {profile.full_name || user?.email || "Administrator"}
              </div>
            </header>

            {error && <div className="error">{error}</div>}
            {success && <div className="success">{success}</div>}

            {active === "Overview" ? (
              <>
                <div className="grid">
                  {stats.map((stat) => (
                    <div className="stat" key={stat.title}>
                      <div className="panel-head">
                        <span className="stat-title">{stat.title}</span>
                        <span className="stat-icon">{stat.icon}</span>
                      </div>
                      <div className="stat-value">{stat.value}</div>
                    </div>
                  ))}
                </div>

                <section className="panel">
                  <div className="panel-head">
                    <h2>Welcome to FitTrack</h2>
                    <span className="status">Connected session</span>
                  </div>
                  <p className="muted">
                    Your administrator dashboard is ready.
                    Select a section from the sidebar to view
                    its database records.
                  </p>
                </section>

                <section className="panel">
                  <div className="panel-head">
                    <h2>Database Overview</h2>
                    <button className="refresh" onClick={loadDashboard}>
                      Refresh Data
                    </button>
                  </div>

                  <div className="table-wrap">
                    <table>
                      <thead>
                        <tr>
                          <th>DATABASE TABLE</th>
                          <th>RECORDS</th>
                          <th>STATUS</th>
                        </tr>
                      </thead>
                      <tbody>
                        {menu.filter((item) => item.table).map((item) => (
                          <tr key={item.table}>
                            <td>{item.table}</td>
                            <td>{data[item.table]?.length ?? 0}</td>
                            <td><span className="status">Loaded</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              </>
            ) : active === "Plans" ? (
              <>
                <section className="panel">
                  <h2>Add Membership Plan</h2>
                  <p className="muted">
                    Create a new membership plan for your gym.
                  </p>

                  <form className="form-grid" onSubmit={addMembershipPlan}>
                    <input
                      type="text"
                      placeholder="Plan Name"
                      value={planName}
                      onChange={(e) => setPlanName(e.target.value)}
                      required
                    />

                    <input
                      type="number"
                      placeholder="Duration (Days)"
                      value={planDuration}
                      onChange={(e) => setPlanDuration(e.target.value)}
                      min="1"
                      required
                    />

                    <input
                      type="number"
                      placeholder="Price (₱)"
                      value={planPrice}
                      onChange={(e) => setPlanPrice(e.target.value)}
                      min="0"
                      step="0.01"
                      required
                    />

                    <button className="refresh" type="submit" disabled={saving}>
                      {saving ? "Saving..." : "Save Membership Plan"}
                    </button>
                  </form>
                </section>

                <section className="panel">
                  <div className="panel-head">
                    <div>
                      <h2>Membership Plans</h2>
                      <div className="muted">
                        Total plans: {selectedRows.length}
                      </div>
                    </div>
                    <button className="refresh" onClick={loadDashboard}>
                      Refresh
                    </button>
                  </div>

                  {selectedRows.length === 0 ? (
                    <div className="empty">No membership plans found.</div>
                  ) : (
                    <div className="table-wrap">
                      <table>
                        <thead>
                          <tr>
                            <th>ID</th>
                            <th>PLAN NAME</th>
                            <th>DURATION (DAYS)</th>
                            <th>PRICE</th>
                          </tr>
                        </thead>
                        <tbody>
                          {selectedRows.map((row) => (
                            <tr key={row.id}>
                              <td>{row.id}</td>
                              <td>{row.plan_name}</td>
                              <td>{row.duration_days}</td>
                              <td>
                                ₱{Number(row.price).toLocaleString("en-PH", {
                                  minimumFractionDigits: 2,
                                })}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              </>
            ) : active === "Memberships" ? (
              <>
                <section className="panel">
                  <h2>Enroll Member</h2>
                  <p className="muted">
                    Assign a membership plan to an existing gym member.
                  </p>

                  <form className="form-grid" onSubmit={enrollMember}>
                    <select
                      value={enrollMemberId}
                      onChange={(e) => setEnrollMemberId(e.target.value)}
                      required
                    >
                      <option value="">Select Member</option>
                      {(data.members || []).map((member) => (
                        <option key={member.id} value={member.id}>
                          {member.full_name} — {member.email}
                        </option>
                      ))}
                    </select>

                    <select
                      value={enrollPlanId}
                      onChange={(e) => setEnrollPlanId(e.target.value)}
                      required
                    >
                      <option value="">Select Membership Plan</option>
                      {(data.membership_plans || []).map((plan) => (
                        <option key={plan.id} value={plan.id}>
                          {plan.plan_name} — ₱{Number(plan.price).toLocaleString("en-PH")} ({plan.duration_days} days)
                        </option>
                      ))}
                    </select>

                    <input
                      type="date"
                      value={enrollStartDate}
                      onChange={(e) => setEnrollStartDate(e.target.value)}
                      required
                    />

                    <button className="refresh" type="submit" disabled={saving}>
                      {saving ? "Enrolling..." : "Enroll Member"}
                    </button>
                  </form>
                </section>

                <section className="panel">
                  <div className="panel-head">
                    <div>
                      <h2>Membership Records</h2>
                      <div className="muted">
                        Total records: {selectedRows.length}
                      </div>
                    </div>
                    <button className="refresh" onClick={loadDashboard}>
                      Refresh
                    </button>
                  </div>

                  {selectedRows.length === 0 ? (
                    <div className="empty">
                      No membership records found.
                    </div>
                  ) : (
                    <div className="table-wrap">
                      <table>
                        <thead>
                          <tr>
                            <th>ID</th>
                            <th>MEMBER</th>
                            <th>PLAN</th>
                            <th>START DATE</th>
                            <th>END DATE</th>
                            <th>STATUS</th>
                          </tr>
                        </thead>
                        <tbody>
                          {selectedRows.map((row) => {
                            const member = (data.members || []).find(
                              (item) => item.id === row.member_id
                            );
                            const plan = (data.membership_plans || []).find(
                              (item) => item.id === row.plan_id
                            );

                            return (
                              <tr key={row.id}>
                                <td>{row.id}</td>
                                <td>{member?.full_name || `Member #${row.member_id}`}</td>
                                <td>{plan?.plan_name || `Plan #${row.plan_id}`}</td>
                                <td>{row.start_date}</td>
                                <td>{row.end_date}</td>
                                <td>
                                  <span className="status">{row.status}</span>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              </>
            ) : active === "Members" ? (
              <>
                <section className="panel">
                  <div className="panel-head">
                    <div>
                      <h2>Member Management</h2>
                      <div className="muted">
                        View and manage registered gym members.
                      </div>
                    </div>

                    <button className="refresh" onClick={loadDashboard}>
                      Refresh
                    </button>
                  </div>

                  <input
                    className="member-search"
                    type="text"
                    placeholder="Search by name, email, or contact number..."
                    value={searchMember}
                    onChange={(e) => setSearchMember(e.target.value)}
                  />

                  <select
                    className="member-filter"
                    value={memberStatusFilter}
                    onChange={(e) => setMemberStatusFilter(e.target.value)}
                  >
                    <option value="all">All Statuses</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>

                  <div className="muted" style={{ marginBottom: 15 }}>
                    Showing {filteredMembers.length} of {(data.members || []).length} members
                  </div>

                  {filteredMembers.length === 0 ? (
                    <div className="empty">No members found.</div>
                  ) : (
                    <div className="table-wrap">
                      <table>
                        <thead>
                          <tr>
                            <th>ID</th>
                            <th>FULL NAME</th>
                            <th>EMAIL</th>
                            <th>CONTACT NUMBER</th>
                            <th>JOIN DATE</th>
                            <th>STATUS</th>
                            <th>ACTION</th>
                          </tr>
                        </thead>

                        <tbody>
                          {filteredMembers.map((member) => (
                            <tr key={member.id}>
                              <td>{member.id}</td>
                              <td>{member.full_name}</td>
                              <td>{member.email || "—"}</td>

                              <td>
                                {editingMember === member.id ? (
                                  <input
                                    className="member-edit"
                                    type="tel"
                                    placeholder="Contact number"
                                    value={editContact}
                                    onChange={(e) => setEditContact(e.target.value)}
                                  />
                                ) : (
                                  member.contact_number || "Not provided"
                                )}
                              </td>

                              <td>{member.join_date}</td>

                              <td>
                                <span className="status">{member.status}</span>
                              </td>

                              <td>
                                {editingMember === member.id ? (
                                  <>
                                    <button
                                      className="refresh"
                                      disabled={saving}
                                      onClick={() => saveMemberContact(member)}
                                    >
                                      {saving ? "Saving..." : "Save"}
                                    </button>

                                    <button
                                      className="secondary"
                                      disabled={saving}
                                      onClick={() => {
                                        setEditingMember(null);
                                        setEditContact("");
                                      }}
                                    >
                                      Cancel
                                    </button>
                                  </>
                                ) : (
                                  <button
                                    className="refresh"
                                    onClick={() => {
                                      setEditingMember(member.id);
                                      setEditContact(member.contact_number || "");
                                      setError("");
                                      setSuccess("");
                                    }}
                                  >
                                    Edit Contact
                                  </button>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>

                <section className="panel">
                  <div className="panel-head">
                    <div>
                      <h2>Member Registration</h2>
                      <p className="muted">
                        Send an invitation to a new member using their email address.
                      </p>
                    </div>

                    <button
                      className="refresh"
                      type="button"
                      onClick={() => {
                        setShowAddMember((current) => !current);
                        setError("");
                        setSuccess("");
                      }}
                    >
                      {showAddMember ? "Close Form" : "Add Member"}
                    </button>
                  </div>

                  {showAddMember && (
                    <form className="form-grid" onSubmit={addMember}>
                      <input
                        type="text"
                        placeholder="Member Full Name"
                        value={newMemberName}
                        onChange={(e) => setNewMemberName(e.target.value)}
                        required
                      />

                      <input
                        type="email"
                        placeholder="Member Email Address"
                        value={newMemberEmail}
                        onChange={(e) => setNewMemberEmail(e.target.value)}
                        required
                      />

                      <input
                        type="tel"
                        placeholder="Contact Number (Optional)"
                        value={newMemberContact}
                        onChange={(e) => setNewMemberContact(e.target.value)}
                      />

                      <button
                        className="refresh"
                        type="submit"
                        disabled={saving}
                      >
                        {saving ? "Sending Invitation..." : "Send Member Invitation"}
                      </button>

                      <p className="muted">
                        The member will receive an email invitation to finish setting up
                        their account and create their own password.
                      </p>
                    </form>
                  )}
                </section>
              </>
            
            ) : active === "Trainers" ? (
              <>
                <section className="panel">
                  <div className="panel-head">
                    <div>
                      <h2>Trainer Management</h2>
                      <div className="muted">
                        Add, update, and remove gym trainers.
                      </div>
                    </div>
                    <button
                      className="refresh"
                      type="button"
                      onClick={() => {
                        if (showTrainerForm) {
                          setShowTrainerForm(false);
                          setEditingTrainer(null);
                          setTrainerName("");
                          setTrainerEmail("");
                          setTrainerContact("");
                          setTrainerSpecialization("");
                        } else {
                          setEditingTrainer(null);
                          setTrainerName("");
                          setTrainerEmail("");
                          setTrainerContact("");
                          setTrainerSpecialization("");
                          setShowTrainerForm(true);
                        }
                        setError("");
                        setSuccess("");
                      }}
                    >
                      {showTrainerForm ? "Close Form" : "Add Trainer"}
                    </button>
                  </div>

                  {showTrainerForm && (
                    <form className="form-grid" onSubmit={saveTrainer}>
                      <input
                        type="text"
                        placeholder="Trainer Full Name"
                        value={trainerName}
                        onChange={(e) => setTrainerName(e.target.value)}
                        required
                      />
                      <input
                        type="email"
                        placeholder="Trainer Email Address"
                        value={trainerEmail}
                        onChange={(e) => setTrainerEmail(e.target.value)}
                        required
                      />
                      <input
                        type="tel"
                        placeholder="Contact Number"
                        value={trainerContact}
                        onChange={(e) => setTrainerContact(e.target.value)}
                      />
                      <input
                        type="text"
                        placeholder="Specialization"
                        value={trainerSpecialization}
                        onChange={(e) => setTrainerSpecialization(e.target.value)}
                        required
                      />
                      <button className="refresh" type="submit" disabled={saving}>
                        {saving
                          ? "Saving..."
                          : editingTrainer
                          ? "Update Trainer"
                          : "Save Trainer"}
                      </button>
                    </form>
                  )}
                </section>

                <section className="panel">
                  <div className="panel-head">
                    <div>
                      <h2>Trainer Records</h2>
                      <div className="muted">
                        Total trainers: {selectedRows.length}
                      </div>
                    </div>
                    <button className="refresh" onClick={loadDashboard} disabled={loading}>
                      Refresh
                    </button>
                  </div>

                  {selectedRows.length === 0 ? (
                    <div className="empty">No trainers found.</div>
                  ) : (
                    <div className="table-wrap">
                      <table>
                        <thead>
                          <tr>
                            <th>ID</th>
                            <th>FULL NAME</th>
                            <th>EMAIL</th>
                            <th>CONTACT NUMBER</th>
                            <th>SPECIALIZATION</th>
                            <th>ACTION</th>
                          </tr>
                        </thead>
                        <tbody>
                          {selectedRows.map((trainer) => (
                            <tr key={trainer.id}>
                              <td>{trainer.id}</td>
                              <td>{trainer.full_name}</td>
                              <td>{trainer.email}</td>
                              <td>{trainer.contact_number || "—"}</td>
                              <td>{trainer.specialization}</td>
                              <td>
                                <button
                                  className="refresh"
                                  type="button"
                                  disabled={saving}
                                  onClick={() => startEditTrainer(trainer)}
                                >
                                  Edit
                                </button>
                                <button
                                  className="secondary"
                                  type="button"
                                  disabled={saving}
                                  onClick={() => deleteTrainer(trainer)}
                                >
                                  Delete
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              </>
            ) : active === "Classes" ? (
              <>
                <section className="panel">
                  <div className="panel-head">
                    <div>
                      <h2>Class Management</h2>
                      <div className="muted">
                        Add, update, and remove fitness classes.
                      </div>
                    </div>

                    <button
                      className="refresh"
                      type="button"
                      onClick={() => {
                        if (showClassForm) {
                          setShowClassForm(false);
                          setEditingClass(null);
                          setClassName("");
                          setClassDescription("");
                          setClassDifficulty("Beginner");
                        } else {
                          setEditingClass(null);
                          setClassName("");
                          setClassDescription("");
                          setClassDifficulty("Beginner");
                          setShowClassForm(true);
                        }
                        setError("");
                        setSuccess("");
                      }}
                    >
                      {showClassForm ? "Close Form" : "Add Class"}
                    </button>
                  </div>

                  {showClassForm && (
                    <form className="form-grid" onSubmit={saveClass}>
                      <input
                        type="text"
                        placeholder="Class Name"
                        value={className}
                        onChange={(e) => setClassName(e.target.value)}
                        required
                      />

                      <input
                        type="text"
                        placeholder="Class Description"
                        value={classDescription}
                        onChange={(e) => setClassDescription(e.target.value)}
                        required
                      />

                      <select
                        value={classDifficulty}
                        onChange={(e) => setClassDifficulty(e.target.value)}
                        required
                      >
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                      </select>

                      <button className="refresh" type="submit" disabled={saving}>
                        {saving
                          ? "Saving..."
                          : editingClass
                          ? "Update Class"
                          : "Save Class"}
                      </button>
                    </form>
                  )}
                </section>

                <section className="panel">
                  <div className="panel-head">
                    <div>
                      <h2>Classes Records</h2>
                      <div className="muted">
                        Total classes: {selectedRows.length}
                      </div>
                    </div>

                    <button
                      className="refresh"
                      onClick={loadDashboard}
                      disabled={loading}
                    >
                      Refresh
                    </button>
                  </div>

                  {selectedRows.length === 0 ? (
                    <div className="empty">No fitness classes found.</div>
                  ) : (
                    <div className="table-wrap">
                      <table>
                        <thead>
                          <tr>
                            <th>ID</th>
                            <th>CLASS NAME</th>
                            <th>DESCRIPTION</th>
                            <th>DIFFICULTY LEVEL</th>
                            <th>CREATED AT</th>
                            <th>ACTION</th>
                          </tr>
                        </thead>
                        <tbody>
                          {selectedRows.map((gymClass) => (
                            <tr key={gymClass.id}>
                              <td>{gymClass.id}</td>
                              <td>{gymClass.class_name}</td>
                              <td>{gymClass.description}</td>
                              <td>{gymClass.difficulty_level}</td>
                              <td>{gymClass.created_at}</td>
                              <td>
                                <button
                                  className="refresh"
                                  type="button"
                                  disabled={saving}
                                  onClick={() => startEditClass(gymClass)}
                                >
                                  Edit
                                </button>
                                <button
                                  className="secondary"
                                  type="button"
                                  disabled={saving}
                                  onClick={() => deleteClass(gymClass)}
                                >
                                  Delete
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              </>
            
            ) : active === "Schedules" ? (
              <>
                <section className="panel">
                  <div className="panel-head">
                    <div>
                      <h2>Schedule Management</h2>
                      <div className="muted">
                        Add, update, and remove class schedules.
                      </div>
                    </div>

                    <button
                      className="refresh"
                      type="button"
                      onClick={() => {
                        if (showScheduleForm) {
                          setShowScheduleForm(false);
                          setEditingSchedule(null);
                          setScheduleClassId("");
                          setScheduleTrainerId("");
                          setScheduleDate("");
                          setScheduleStartTime("");
                          setScheduleEndTime("");
                          setScheduleCapacity("20");
                        } else {
                          setEditingSchedule(null);
                          setScheduleClassId("");
                          setScheduleTrainerId("");
                          setScheduleDate("");
                          setScheduleStartTime("");
                          setScheduleEndTime("");
                          setScheduleCapacity("20");
                          setShowScheduleForm(true);
                        }

                        setError("");
                        setSuccess("");
                      }}
                    >
                      {showScheduleForm ? "Close Form" : "Add Schedule"}
                    </button>
                  </div>

                  {showScheduleForm && (
                    <form className="form-grid" onSubmit={saveSchedule}>
                      <select
                        value={scheduleClassId}
                        onChange={(e) => setScheduleClassId(e.target.value)}
                        required
                      >
                        <option value="">Select Fitness Class</option>
                        {(data.fitness_classes || []).map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.class_name}
                          </option>
                        ))}
                      </select>

                      <select
                        value={scheduleTrainerId}
                        onChange={(e) => setScheduleTrainerId(e.target.value)}
                        required
                      >
                        <option value="">Select Trainer</option>
                        {(data.trainers || []).map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.full_name}
                          </option>
                        ))}
                      </select>

                      <label className="muted">Schedule Date</label>
                      <input
                        type="date"
                        value={scheduleDate}
                        onChange={(e) => setScheduleDate(e.target.value)}
                        required
                      />

                      <label className="muted">Start Time</label>
                      <input
                        type="time"
                        value={scheduleStartTime}
                        onChange={(e) => setScheduleStartTime(e.target.value)}
                        required
                      />

                      <label className="muted">End Time</label>
                      <input
                        type="time"
                        value={scheduleEndTime}
                        onChange={(e) => setScheduleEndTime(e.target.value)}
                        required
                      />

                      <label className="muted">Capacity</label>
                      <input
                        type="number"
                        min="1"
                        placeholder="Class Capacity"
                        value={scheduleCapacity}
                        onChange={(e) => setScheduleCapacity(e.target.value)}
                        required
                      />

                      <button
                        className="refresh"
                        type="submit"
                        disabled={saving}
                      >
                        {saving
                          ? "Saving..."
                          : editingSchedule
                          ? "Update Schedule"
                          : "Save Schedule"}
                      </button>
                    </form>
                  )}
                </section>

                <section className="panel">
                  <div className="panel-head">
                    <div>
                      <h2>Schedule Records</h2>
                      <div className="muted">
                        Total schedules: {selectedRows.length}
                      </div>
                    </div>

                    <button
                      className="refresh"
                      type="button"
                      onClick={loadDashboard}
                      disabled={loading}
                    >
                      Refresh
                    </button>
                  </div>

                  {selectedRows.length === 0 ? (
                    <div className="empty">
                      No schedules found. Click Add Schedule to create one.
                    </div>
                  ) : (
                    <div className="table-wrap">
                      <table>
                        <thead>
                          <tr>
                            <th>ID</th>
                            <th>FITNESS CLASS</th>
                            <th>TRAINER</th>
                            <th>DATE</th>
                            <th>START TIME</th>
                            <th>END TIME</th>
                            <th>CAPACITY</th>
                            <th>ACTION</th>
                          </tr>
                        </thead>

                        <tbody>
                          {selectedRows.map((schedule) => {
                            const gymClass = (data.fitness_classes || []).find(
                              (item) =>
                                String(item.id) === String(schedule.class_id)
                            );

                            const trainer = (data.trainers || []).find(
                              (item) =>
                                String(item.id) === String(schedule.trainer_id)
                            );

                            return (
                              <tr key={schedule.id}>
                                <td>{schedule.id}</td>
                                <td>
                                  {gymClass?.class_name ||
                                    `Class #${schedule.class_id}`}
                                </td>
                                <td>
                                  {trainer?.full_name ||
                                    `Trainer #${schedule.trainer_id}`}
                                </td>
                                <td>{schedule.schedule_date}</td>
                                <td>{schedule.start_time}</td>
                                <td>{schedule.end_time}</td>
                                <td>{schedule.capacity}</td>
                                <td>
                                  <button
                                    className="refresh"
                                    type="button"
                                    disabled={saving}
                                    onClick={() => startEditSchedule(schedule)}
                                  >
                                    Edit
                                  </button>

                                  <button
                                    className="secondary"
                                    type="button"
                                    disabled={saving}
                                    onClick={() => deleteSchedule(schedule)}
                                  >
                                    Delete
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              </>
            
            ) : active === "Workouts" ? (
              <>
                <section className="panel">
                  <div className="panel-head">
                    <div>
                      <h2>Workout Management</h2>
                      <div className="muted">
                        Record workout progress for gym members.
                      </div>
                    </div>

                    <button
                      className="refresh"
                      type="button"
                      onClick={() => {
                        setShowWorkoutForm((current) => !current);
                        setError("");
                        setSuccess("");
                      }}
                    >
                      {showWorkoutForm ? "Close Form" : "Add Workout"}
                    </button>
                  </div>

                  {showWorkoutForm && (
                    <form className="form-grid" onSubmit={saveWorkout}>
                      <label className="muted">Select Member</label>
                      <select
                        value={workoutMemberId}
                        onChange={(e) => setWorkoutMemberId(e.target.value)}
                        required
                      >
                        <option value="">Select Member</option>
                        {(data.members || []).map((member) => (
                          <option key={member.id} value={member.id}>
                            {member.full_name} — {member.email}
                          </option>
                        ))}
                      </select>

                      <label className="muted">Workout Type</label>
                      <input
                        type="text"
                        placeholder="Example: Chest, Shoulders, Triceps"
                        value={workoutType}
                        onChange={(e) => setWorkoutType(e.target.value)}
                        required
                      />

                      <label className="muted">Weight (kg) - Optional</label>
                      <input
                        type="number"
                        min="0"
                        step="0.1"
                        placeholder="Weight in kilograms"
                        value={workoutWeight}
                        onChange={(e) => setWorkoutWeight(e.target.value)}
                      />

                      <label className="muted">Duration (minutes) - Optional</label>
                      <input
                        type="number"
                        min="1"
                        step="1"
                        placeholder="Workout duration"
                        value={workoutDuration}
                        onChange={(e) => setWorkoutDuration(e.target.value)}
                      />

                      <label className="muted">Workout Date</label>
                      <input
                        type="date"
                        value={workoutDate}
                        onChange={(e) => setWorkoutDate(e.target.value)}
                        required
                      />

                      <label className="muted">Notes - Optional</label>
                      <input
                        type="text"
                        placeholder="Additional workout notes"
                        value={workoutNotes}
                        onChange={(e) => setWorkoutNotes(e.target.value)}
                      />

                      <button
                        className="refresh"
                        type="submit"
                        disabled={saving}
                      >
                        {saving ? "Saving Workout..." : "Save Workout"}
                      </button>
                    </form>
                  )}
                </section>

                <section className="panel">
                  <div className="panel-head">
                    <div>
                      <h2>Workout Records</h2>
                      <div className="muted">
                        Total workouts: {selectedRows.length}
                      </div>
                    </div>

                    <button
                      className="refresh"
                      type="button"
                      onClick={loadDashboard}
                      disabled={loading}
                    >
                      Refresh
                    </button>
                  </div>

                  {selectedRows.length === 0 ? (
                    <div className="empty">
                      No workout records found. Click Add Workout to create one.
                    </div>
                  ) : (
                    <div className="table-wrap">
                      <table>
                        <thead>
                          <tr>
                            <th>ID</th>
                            <th>MEMBER</th>
                            <th>WORKOUT TYPE</th>
                            <th>WEIGHT (KG)</th>
                            <th>DURATION (MIN)</th>
                            <th>WORKOUT DATE</th>
                            <th>NOTES</th>
                          </tr>
                        </thead>

                        <tbody>
                          {selectedRows.map((workout) => {
                            const member = (data.members || []).find(
                              (item) => item.id === workout.member_id
                            );

                            return (
                              <tr key={workout.id}>
                                <td>{workout.id}</td>
                                <td>
                                  {member?.full_name ||
                                    `Member #${workout.member_id}`}
                                </td>
                                <td>{workout.workout_type}</td>
                                <td>{workout.weight_kg ?? "—"}</td>
                                <td>{workout.duration_minutes ?? "—"}</td>
                                <td>{workout.workout_date}</td>
                                <td>{workout.notes || "—"}</td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              </>
            ) : (
              <section className="panel">
                <div className="panel-head">
                  <div>
                    <h2>{active} Records</h2>
                    <div className="muted">
                      Total records: {selectedRows.length}
                    </div>
                  </div>

                  <button className="refresh" onClick={loadDashboard}>
                    Refresh
                  </button>
                </div>

                {selectedRows.length === 0 ? (
                  <div className="empty">
                    No records found in this section.
                  </div>
                ) : (
                  <div className="table-wrap">
                    <table>
                      <thead>
                        <tr>
                          {Object.keys(selectedRows[0]).map((key) => (
                            <th key={key}>{key.replaceAll("_", " ")}</th>
                          ))}
                        </tr>
                      </thead>

                      <tbody>
                        {selectedRows.map((row, index) => (
                          <tr key={row.id ?? index}>
                            {Object.keys(selectedRows[0]).map((key) => (
                              <td key={key}>
                                {row[key] === null
                                  ? "—"
                                  : typeof row[key] === "object"
                                  ? JSON.stringify(row[key])
                                  : String(row[key])}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            )}      
          </main>
        </div>
      </>
   );
  }