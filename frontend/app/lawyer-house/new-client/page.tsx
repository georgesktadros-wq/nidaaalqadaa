"use client";

import { useMemo, useState } from "react";

export default function NewClientPage() {
  const generatedClientAccessId = useMemo(() => {
    const randomPart = Math.floor(100000 + Math.random() * 900000);
    return `NQ-CL-${randomPart}`;
  }, []);

  const generatedClientNumber = useMemo(() => {
    const randomPart = Math.floor(1000 + Math.random() * 9000);
    return `CL-${randomPart}`;
  }, []);

  const [firstName, setFirstName] = useState("");
  const [fatherName, setFatherName] = useState("");
  const [lastName, setLastName] = useState("");
  const [gender, setGender] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [nationality, setNationality] = useState("لبناني");
  const [maritalStatus, setMaritalStatus] = useState("");
  const [countryCode, setCountryCode] = useState("+961");
  const [phone, setPhone] = useState("");
  const [secondaryPhone, setSecondaryPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [identityType, setIdentityType] = useState("");
  const [identityNumber, setIdentityNumber] = useState("");
  const [clientStatus, setClientStatus] = useState("نشط");
  const [priority, setPriority] = useState("عادية");
  const [preferredContactMethod, setPreferredContactMethod] = useState("");
  const [mood, setMood] = useState("");
  const [notes, setNotes] = useState("");
  const [saveMessage, setSaveMessage] = useState("");
  const [clientPhotoName, setClientPhotoName] = useState("");

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "12px 14px",
    borderRadius: "10px",
    border: "1px solid #334155",
    background: "#0f172a",
    color: "#e5e7eb",
    fontSize: "15px",
    outline: "none",
    boxSizing: "border-box",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    marginBottom: "8px",
    color: "#cbd5e1",
    fontSize: "14px",
    fontWeight: 600,
    textAlign: "right",
  };

  const sectionTitleStyle: React.CSSProperties = {
    fontSize: "20px",
    marginBottom: "16px",
    color: "#f8fafc",
  };

  const sectionBoxStyle: React.CSSProperties = {
    background: "#111827",
    border: "1px solid #1f2937",
    borderRadius: "16px",
    padding: "20px",
  };

  const handleDigitsOnly = (
    value: string,
    setter: React.Dispatch<React.SetStateAction<string>>
  ) => {
    const digitsOnly = value.replace(/\D/g, "");
    setter(digitsOnly);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    setSaveMessage(
      `تم التحقق من البيانات مبدئيًا. رقم client هو: ${generatedClientNumber} — ورقم تعريف الوصول هو: ${generatedClientAccessId}`
    );
  };

  return (
    <main
      dir="rtl"
      style={{
        minHeight: "100vh",
        padding: "40px",
        background: "#020617",
        fontFamily: "Arial, sans-serif",
        color: "#e5e7eb",
        textAlign: "right",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <h1 style={{ fontSize: "32px", marginBottom: "12px", color: "#f8fafc" }}>
          فتح سجل client جديد
        </h1>

        <p style={{ color: "#9ca3af", lineHeight: "1.8", marginBottom: "28px" }}>
          هذه نسخة موسعة من السجل. تم تفعيل طبقة حماية أولية عبر منع الحفظ المحلي
          من هذه الصفحة، إيقاف autocomplete، والتحقق الأولي من بعض الحقول الحساسة.
        </p>

        <div
          style={{
            background: "#3f1d1d",
            border: "1px solid #7f1d1d",
            color: "#fecaca",
            borderRadius: "12px",
            padding: "14px 16px",
            marginBottom: "24px",
          }}
        >
          تنبيه: هذه الصفحة لا تحفظ حاليًا معلومات client الحساسة داخل المتصفح من
          أجل الحماية الأولية. سنربط الحفظ الآمن لاحقًا.
        </div>

        <form
          onSubmit={handleSubmit}
          autoComplete="off"
          style={{ display: "flex", flexDirection: "column", gap: "20px" }}
        >
          <section style={sectionBoxStyle}>
            <h2 style={sectionTitleStyle}>تعريف الوصول الخاص بالعميل</h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "16px",
              }}
            >
              <div>
                <label style={labelStyle}>Client Number</label>
                <input
                  style={{
                    ...inputStyle,
                    background: "#1e293b",
                    fontWeight: 700,
                    letterSpacing: "0.5px",
                  }}
                  value={generatedClientNumber}
                  readOnly
                />
              </div>

              <div>
                <label style={labelStyle}>Client Access ID</label>
                <input
                  style={{
                    ...inputStyle,
                    background: "#1e293b",
                    fontWeight: 700,
                    letterSpacing: "0.5px",
                  }}
                  value={generatedClientAccessId}
                  readOnly
                />
              </div>
            </div>
          </section>

          <section style={sectionBoxStyle}>
            <h2 style={sectionTitleStyle}>الهوية الأساسية</h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "260px 1fr",
                gap: "20px",
                alignItems: "start",
              }}
            >
              <div>
                <label style={labelStyle}>صورة client</label>

                <div
                  style={{
                    width: "100%",
                    maxWidth: "220px",
                    aspectRatio: "35 / 45",
                    borderRadius: "14px",
                    border: "1px dashed #475569",
                    background: "#0f172a",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#94a3b8",
                    fontSize: "14px",
                    textAlign: "center",
                    padding: "12px",
                    boxSizing: "border-box",
                    marginBottom: "12px",
                  }}
                >
                  صورة شمسية
                  <br />
                  3.5 × 4.5 سم
                </div>

                <input
                  type="file"
                  style={inputStyle}
                  accept=".png,.jpg,.jpeg,.webp"
                  onChange={(e) =>
                    setClientPhotoName(e.target.files?.[0]?.name || "")
                  }
                />

                <div
                  style={{
                    color: "#94a3b8",
                    fontSize: "13px",
                    marginTop: "10px",
                    lineHeight: "1.7",
                  }}
                >
                  يفضّل اعتماد صورة عمودية بخلفية واضحة وبنسبة صورة شمسية.
                </div>

                {clientPhotoName ? (
                  <div
                    style={{
                      color: "#cbd5e1",
                      fontSize: "13px",
                      marginTop: "8px",
                      wordBreak: "break-word",
                    }}
                  >
                    الملف المختار: {clientPhotoName}
                  </div>
                ) : null}
              </div>

              <div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                    gap: "16px",
                  }}
                >
                  <div>
                    <label style={labelStyle}>الاسم</label>
                    <input
                      style={inputStyle}
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      required
                      maxLength={50}
                    />
                  </div>

                  <div>
                    <label style={labelStyle}>اسم الأب</label>
                    <input
                      style={inputStyle}
                      value={fatherName}
                      onChange={(e) => setFatherName(e.target.value)}
                      required
                      maxLength={50}
                    />
                  </div>

                  <div>
                    <label style={labelStyle}>الشهرة</label>
                    <input
                      style={inputStyle}
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      required
                      maxLength={50}
                    />
                  </div>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                    gap: "16px",
                    marginTop: "16px",
                  }}
                >
                  <div>
                    <label style={labelStyle}>الجنس</label>
                    <select
                      style={inputStyle}
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                      required
                    >
                      <option value="">اختر</option>
                      <option value="ذكر">ذكر</option>
                      <option value="أنثى">أنثى</option>
                    </select>
                  </div>

                  <div>
                    <label style={labelStyle}>تاريخ الولادة</label>
                    <input
                      type="date"
                      style={inputStyle}
                      value={birthDate}
                      onChange={(e) => setBirthDate(e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <label style={labelStyle}>الجنسية</label>
                    <select
                      style={inputStyle}
                      value={nationality}
                      onChange={(e) => setNationality(e.target.value)}
                      required
                    >
                      <option value="لبناني">لبناني</option>
                      <option value="لبنانية">لبنانية</option>
                      <option value="سوري">سوري</option>
                      <option value="سورية">سورية</option>
                      <option value="فلسطيني">فلسطيني</option>
                      <option value="فلسطينية">فلسطينية</option>
                      <option value="أردني">أردني</option>
                      <option value="أردنية">أردنية</option>
                      <option value="مصري">مصري</option>
                      <option value="مصرية">مصرية</option>
                      <option value="أخرى">أخرى</option>
                    </select>
                  </div>

                  <div>
                    <label style={labelStyle}>الوضع الاجتماعي</label>
                    <select
                      style={inputStyle}
                      value={maritalStatus}
                      onChange={(e) => setMaritalStatus(e.target.value)}
                      required
                    >
                      <option value="">اختر</option>
                      <option value="أعزب">أعزب</option>
                      <option value="عزباء">عزباء</option>
                      <option value="متزوج">متزوج</option>
                      <option value="متزوجة">متزوجة</option>
                      <option value="مطلق">مطلق</option>
                      <option value="مطلقة">مطلقة</option>
                      <option value="أرمل">أرمل</option>
                      <option value="أرملة">أرملة</option>
                      <option value="منفصل">منفصل</option>
                      <option value="منفصلة">منفصلة</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section style={sectionBoxStyle}>
            <h2 style={sectionTitleStyle}>معلومات الاتصال</h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "180px 1fr 1fr 1fr",
                gap: "16px",
              }}
            >
              <div>
                <label style={labelStyle}>Country Code</label>
                <select
                  style={inputStyle}
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  required
                >
                  <option value="+961">+961</option>
                </select>
              </div>

              <div>
                <label style={labelStyle}>رقم الهاتف</label>
                <input
                  style={inputStyle}
                  value={phone}
                  onChange={(e) => handleDigitsOnly(e.target.value, setPhone)}
                  inputMode="numeric"
                  pattern="[0-9]*"
                  required
                  maxLength={8}
                />
              </div>

              <div>
                <label style={labelStyle}>رقم هاتف ثانٍ</label>
                <input
                  style={inputStyle}
                  value={secondaryPhone}
                  onChange={(e) =>
                    handleDigitsOnly(e.target.value, setSecondaryPhone)
                  }
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={8}
                />
              </div>

              <div>
                <label style={labelStyle}>البريد الإلكتروني</label>
                <input
                  type="email"
                  style={inputStyle}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  maxLength={100}
                />
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 2fr",
                gap: "16px",
                marginTop: "16px",
              }}
            >
              <div>
                <label style={labelStyle}>المدينة / المنطقة</label>
                <input
                  style={inputStyle}
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  required
                  maxLength={100}
                />
              </div>

              <div>
                <label style={labelStyle}>العنوان التفصيلي</label>
                <input
                  style={inputStyle}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                  maxLength={200}
                />
              </div>
            </div>
          </section>

          <section style={sectionBoxStyle}>
            <h2 style={sectionTitleStyle}>المستند التعريفي</h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "16px",
              }}
            >
              <div>
                <label style={labelStyle}>نوع المستند التعريفي</label>
                <select
                  style={inputStyle}
                  value={identityType}
                  onChange={(e) => setIdentityType(e.target.value)}
                  required
                >
                  <option value="">اختر</option>
                  <option value="بطاقة هوية">بطاقة هوية</option>
                  <option value="جواز سفر">جواز سفر</option>
                  <option value="إخراج قيد">إخراج قيد</option>
                  <option value="إقامة">إقامة</option>
                  <option value="مستند آخر">مستند آخر</option>
                </select>
              </div>

              <div>
                <label style={labelStyle}>رقم المستند</label>
                <input
                  style={inputStyle}
                  value={identityNumber}
                  onChange={(e) => setIdentityNumber(e.target.value)}
                  required
                  maxLength={100}
                />
              </div>
            </div>

            <div style={{ marginTop: "16px" }}>
              <label style={labelStyle}>Upload المستند</label>
              <input
                type="file"
                style={inputStyle}
                accept=".pdf,.png,.jpg,.jpeg,.webp"
              />
            </div>
          </section>

          <section style={sectionBoxStyle}>
            <h2 style={sectionTitleStyle}>إدارة العلاقة مع client</h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                gap: "16px",
              }}
            >
              <div>
                <label style={labelStyle}>حالة client</label>
                <select
                  style={inputStyle}
                  value={clientStatus}
                  onChange={(e) => setClientStatus(e.target.value)}
                  required
                >
                  <option value="نشط">نشط</option>
                  <option value="غير نشط">غير نشط</option>
                  <option value="محتمل">محتمل</option>
                  <option value="موقوف">موقوف</option>
                  <option value="مؤرشف">مؤرشف</option>
                </select>
              </div>

              <div>
                <label style={labelStyle}>درجة الأولوية</label>
                <select
                  style={inputStyle}
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  required
                >
                  <option value="عادية">عادية</option>
                  <option value="متوسطة">متوسطة</option>
                  <option value="عالية">عالية</option>
                  <option value="عاجلة">عاجلة</option>
                </select>
              </div>

              <div>
                <label style={labelStyle}>طريقة التواصل المفضلة</label>
                <select
                  style={inputStyle}
                  value={preferredContactMethod}
                  onChange={(e) => setPreferredContactMethod(e.target.value)}
                  required
                >
                  <option value="">اختر</option>
                  <option value="اتصال هاتفي">اتصال هاتفي</option>
                  <option value="واتساب">واتساب</option>
                  <option value="بريد إلكتروني">بريد إلكتروني</option>
                  <option value="زيارة مكتبية">زيارة مكتبية</option>
                </select>
              </div>

              <div>
                <label style={labelStyle}>المود</label>
                <select
                  style={inputStyle}
                  value={mood}
                  onChange={(e) => setMood(e.target.value)}
                >
                  <option value="">اختر</option>
                  <option value="هادئ">هادئ</option>
                  <option value="حساس">حساس</option>
                  <option value="متوتر">متوتر</option>
                  <option value="رسمي">رسمي</option>
                  <option value="مستعجل">مستعجل</option>
                </select>
              </div>
            </div>

            <div style={{ marginTop: "16px" }}>
              <label style={labelStyle}>ملاحظات</label>
              <textarea
                style={{ ...inputStyle, minHeight: "120px", resize: "vertical" }}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                maxLength={1000}
              />
            </div>
          </section>

          <button
            type="submit"
            style={{
              background: "#1d4ed8",
              color: "#ffffff",
              padding: "14px 20px",
              borderRadius: "12px",
              border: "none",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: 700,
            }}
          >
            متابعة التحقق الأولي
          </button>

          {saveMessage ? (
            <div
              style={{
                background: "#052e16",
                border: "1px solid #166534",
                color: "#bbf7d0",
                borderRadius: "12px",
                padding: "14px 16px",
              }}
            >
              {saveMessage}
            </div>
          ) : null}
        </form>
      </div>
    </main>
  );
}