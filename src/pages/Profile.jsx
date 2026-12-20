import { useApp } from "../context/AppContext";

export default function Profile() {
  const { user } = useApp();
  const fields =
    user.role === "student"
      ? [
          ["Student ID", user.id], ["Application Number", user.appNo], ["Course", user.course],
          ["Batch", user.batch], ["Name", user.name], ["Gender", user.gender],
          ["Blood Group", user.bloodGroup], ["Mobile", user.mobile], ["Parent Mobile", user.parentMobile],
          ["Father Name", user.father], ["Father Occupation", user.fatherOccupation],
          ["Mother Name", user.mother], ["Aadhaar", user.aadhaar],
        ]
      : [["Faculty ID", user.id], ["Name", user.name], ["Subject", user.subject]];

  return (
    <>
      <h2>Profile</h2>
      <div className="card profile-grid">
        {fields.map(([k, v]) => (
          <div key={k}>
            <label>{k}</label>
            <p>{v}</p>
          </div>
        ))}
      </div>
    </>
  );
}