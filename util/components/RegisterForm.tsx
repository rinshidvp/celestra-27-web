"use client";
import React, { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import events from "@/util/Data/Event";
import competitions from "@/util/Data/competitions";

interface EventItem {
  title: string;
  link: string;
  isteamevent?: boolean;
  teammebercount?: number;
  qrcode: string[];
  amount: number[];
}

const RegisterContent = () => {
  const params = useParams();
  const eventname = params?.eventname as string | undefined;
  const searchParams = useSearchParams();
  const eventType = searchParams.get("type");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [amount, setamount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "gautham");

      setUploading(true);
      setUploadError(null);
      try {
        const response = await fetch(
          "https://api.cloudinary.com/v1_1/di8nopqny/image/upload",
          {
            method: "POST",
            body: formData,
          }
        );
        const data = await response.json();
        if (data.secure_url) {
          setFormData((prev) => ({ ...prev, img_url: data.secure_url }));
        } else {
          setUploadError("Could not upload screenshot. Please try again.");
        }
      } catch (error) {
        console.error("Error uploading file:", error);
        setUploadError("Could not upload screenshot. Please try again.");
      } finally {
        setUploading(false);
      }
    }
  };

  const [eventfound, seteventfound] = useState<EventItem | null>(null);
  const [formData, setFormData] = useState({
    member_0: "",
    email_0: "",
    phone_number_0: "",
    college_0: "",
    year_0: "",
    branch_0: "",
    batch_0: "",

    eventname: eventname ?? "",
    isIEIMember: false,
    img_url: "",
    transactionid: "",
    ieimembershipid: "",
    tkm: false,
    amount: 0,
    member_1: "",
    email_1: "",
    phone_number_1: "",
    college_1: "",
    year_1: "",
    branch_1: "",
    batch_1: "",

    member_2: "",
    email_2: "",
    phone_number_2: "",
    college_2: "",
    year_2: "",
    branch_2: "",
    batch_2: "",

    member_3: "",
    email_3: "",
    phone_number_3: "",
    college_3: "",
    year_3: "",
    branch_3: "",
    batch_3: "",

    member_4: "",
    email_4: "",
    phone_number_4: "",
    college_4: "",
    year_4: "",
    branch_4: "",
    batch_4: "",

    member_5: "",
    email_5: "",
    phone_number_5: "",
    college_5: "",
    year_5: "",
    branch_5: "",
    batch_5: "",

    member_6: "",
    email_6: "",
    phone_number_6: "",
    college_6: "",
    year_6: "",
    branch_6: "",
    batch_6: "",
    referal_id: "",
  });

  useEffect(() => {
    if (!eventfound) return;
    let calculatedAmount = eventfound.amount[0];
    if (formData.isIEIMember) {
      calculatedAmount = eventfound.amount[2];
    } else if (formData.tkm) {
      calculatedAmount = eventfound.amount[1];
    }
    setamount(calculatedAmount);
    setFormData((prev) => ({ ...prev, amount: calculatedAmount }));
  }, [formData.isIEIMember, formData.tkm, eventfound]);

  useEffect(() => {
    window.scrollTo(0, 0);
    let foundevent: EventItem | undefined;
    if (eventType === "event") {
      foundevent = events.find(
        (e) => e.link.toLowerCase() === eventname?.toLowerCase()
      );
    } else if (eventType === "competition") {
      foundevent = competitions.find(
        (e) => e.link.toLowerCase() === eventname?.toLowerCase()
      );
    } else if (eventname) {
      foundevent =
        events.find((e) => e.link.toLowerCase() === eventname.toLowerCase()) ??
        competitions.find((e) => e.link.toLowerCase() === eventname.toLowerCase());
    }
    if (foundevent) {
      seteventfound(foundevent);
      setFormData((prev) => ({ ...prev, eventname: foundevent!.link }));
    }
  }, [eventname, eventType]);

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const target = e.target as HTMLInputElement;
      setFormData((prev) => ({
        ...prev,
        [name]: target.checked,
        ...(name === "isIEIMember" && !target.checked
          ? { ieimembershipid: "" }
          : {}),
      }));
    } else {
      setFormData((prev) => {
        const updatedFormData = { ...prev, [name]: value };

        if (name === "email_0" && value.endsWith("@tkmce.ac.in")) {
          updatedFormData.tkm = true;
        } else if (name === "email_0" && !value.endsWith("@tkmce.ac.in")) {
          updatedFormData.tkm = false;
        }

        return updatedFormData;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setSubmitError(null);

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        await response.json();
        setIsSubmitted(true);
      } else if (response.status === 409) {
        const errorData = await response.json();
        setSubmitError(
          errorData.error || "You have already registered for this event."
        );
      } else {
        setSubmitError(
          "Registration could not be completed right now. Please try again."
        );
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitError("Network error while submitting. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const field =
    "w-full mt-2 min-h-11 px-3.5 py-2.5 text-base bg-cel-off text-cel-charcoal border border-cel-charcoal/20 focus:border-cel-deep";
  const label =
    "block text-xs font-medium tracking-[0.16em] uppercase text-cel-charcoal/80";

  const activeQr = eventfound?.qrcode?.length
    ? formData.isIEIMember
      ? eventfound.qrcode[2]
      : formData.tkm
        ? eventfound.qrcode[1]
        : eventfound.qrcode[0]
    : null;

  if (!eventname) {
    return (
      <div className="min-h-screen bg-cel-cream text-cel-charcoal flex justify-center items-start px-4 sm:px-6 pb-24 pt-32 md:pt-40">
        <div className="max-w-lg w-full bg-cel-off border border-cel-charcoal/15 p-6 sm:p-8 md:p-10 text-center">
          <p className="label-kicker text-cel-deep">Entry form</p>
          <h1 className="font-display mt-3 text-4xl md:text-5xl leading-tight">
            Choose an Event
          </h1>
          <p className="mt-4 text-base leading-relaxed text-cel-charcoal/80">
            Select an event or competition from the CELESTRA &rsquo;27 programme to
            open its registration form.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/events" className="cta-pill justify-center">
              Browse Events
            </Link>
            <Link
              href="/competitions"
              className="cta-ghost justify-center border-cel-charcoal text-cel-charcoal hover:bg-cel-charcoal hover:text-cel-cream"
            >
              Competitions
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cel-cream text-cel-charcoal flex justify-center items-start px-4 sm:px-6 pb-24 pt-32 md:pt-40">
      <div className="max-w-lg w-full bg-cel-off border border-cel-charcoal/15 p-5 sm:p-8 md:p-10">
        {isLoading ? (
          <div className="loader-container" role="status" aria-label="Submitting registration">
            <div className="loader" />
          </div>
        ) : isSubmitted ? (
          <div className="text-center py-8">
            <p className="label-kicker text-cel-deep">Confirmed</p>
            <h1 className="font-display mt-4 text-4xl">Registration Successful!</h1>
            <p className="mt-4 text-base text-cel-charcoal/80">
              Thank you for registering for{" "}
              <span className="text-cel-deep font-semibold">
                {eventfound?.title ?? eventname}
              </span>
              .
            </p>
            <Link href="/events" className="cta-pill mt-8">
              Back to Events
            </Link>
          </div>
        ) : (
          <>
            <p className="label-kicker text-cel-deep">Entry form</p>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl mt-3 mb-8 leading-tight">
              Register for {eventfound?.title ?? eventname}
            </h1>

            {submitError && (
              <div
                role="alert"
                className="mb-6 border-l-2 border-cel-deep bg-cel-cream p-4 text-sm text-cel-charcoal"
              >
                {submitError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="member_0" className={label}>
                  Name
                </label>
                <input
                  id="member_0"
                  type="text"
                  name="member_0"
                  value={formData.member_0}
                  onChange={handleChange}
                  className={field}
                  required
                />
              </div>

              <div>
                <label htmlFor="email_0" className={label}>
                  Email (use @tkmce.ac.in for TKMCE offer)
                </label>
                <input
                  id="email_0"
                  type="email"
                  name="email_0"
                  value={formData.email_0}
                  onChange={handleChange}
                  className={field}
                  required
                />
              </div>

              <label
                htmlFor="tkm"
                className="flex min-h-11 cursor-pointer items-center justify-between gap-4 border border-cel-charcoal/15 px-3.5 py-2.5"
              >
                <span className="text-sm text-cel-charcoal/85">
                  Are you a student of TKMCE?
                </span>
                <input
                  id="tkm"
                  type="checkbox"
                  name="tkm"
                  checked={formData.tkm}
                  onChange={handleChange}
                  className="h-5 w-5 accent-cel-deep"
                />
              </label>

              <div>
                <label htmlFor="college_0" className={label}>
                  College
                </label>
                <input
                  id="college_0"
                  type="text"
                  name="college_0"
                  value={formData.college_0}
                  onChange={handleChange}
                  className={field}
                  required
                />
              </div>

              <div>
                <label htmlFor="phone_number_0" className={label}>
                  Phone Number
                </label>
                <input
                  id="phone_number_0"
                  type="tel"
                  name="phone_number_0"
                  value={formData.phone_number_0}
                  onChange={handleChange}
                  className={field}
                  required
                />
              </div>

              <div>
                <label htmlFor="year_0" className={label}>
                  Year
                </label>
                <select
                  id="year_0"
                  name="year_0"
                  value={formData.year_0}
                  onChange={handleChange}
                  className={field}
                  required
                >
                  <option value="">Select Year</option>
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                  <option value="4th Year">4th Year</option>
                </select>
              </div>

              <div>
                <label htmlFor="branch_0" className={label}>
                  Branch
                </label>
                <select
                  id="branch_0"
                  name="branch_0"
                  value={formData.branch_0}
                  onChange={handleChange}
                  className={field}
                  required
                >
                  <option value="">Select Branch</option>
                  <option value="ece">ECE (T)</option>
                  <option value="mech">Mech (M)</option>
                  <option value="civil">Civil (C)</option>
                  <option value="cs">CS (R)</option>
                  <option value="eee">EEE (E)</option>
                  <option value="chem">Chem (H)</option>
                  <option value="arch">Arch (A)</option>
                  <option value="Cs Ai">CS AI</option>
                  <option value="electrical&computer">ERE</option>
                </select>
              </div>

              <div>
                <label htmlFor="batch_0" className={label}>
                  Batch
                </label>
                <input
                  id="batch_0"
                  type="text"
                  name="batch_0"
                  value={formData.batch_0}
                  onChange={handleChange}
                  className={field}
                  required
                />
              </div>

              {eventfound?.isteamevent &&
                Array.from({ length: eventfound?.teammebercount ?? 0 }).map(
                  (_, index) => {
                    const n = index + 1;
                    return (
                      <fieldset
                        key={n}
                        className="mt-6 space-y-4 border border-cel-charcoal/15 bg-cel-cream p-4 sm:p-5"
                      >
                        <legend className="label-kicker px-2 text-cel-deep">
                          Member {index + 2}
                        </legend>
                        <div>
                          <label htmlFor={`member_${n}`} className={label}>
                            Full Name
                          </label>
                          <input
                            id={`member_${n}`}
                            type="text"
                            name={`member_${n}`}
                            onChange={handleChange}
                            className={field}
                          />
                        </div>
                        <div>
                          <label htmlFor={`email_${n}`} className={label}>
                            Email
                          </label>
                          <input
                            id={`email_${n}`}
                            type="email"
                            name={`email_${n}`}
                            onChange={handleChange}
                            className={field}
                          />
                        </div>
                        <div>
                          <label htmlFor={`phone_number_${n}`} className={label}>
                            Phone Number
                          </label>
                          <input
                            id={`phone_number_${n}`}
                            type="tel"
                            name={`phone_number_${n}`}
                            onChange={handleChange}
                            className={field}
                          />
                        </div>
                        <div>
                          <label htmlFor={`college_${n}`} className={label}>
                            College
                          </label>
                          <input
                            id={`college_${n}`}
                            type="text"
                            name={`college_${n}`}
                            onChange={handleChange}
                            className={field}
                          />
                        </div>
                        <div>
                          <label htmlFor={`year_${n}`} className={label}>
                            Year
                          </label>
                          <select
                            id={`year_${n}`}
                            name={`year_${n}`}
                            onChange={handleChange}
                            className={field}
                          >
                            <option value="">Choose Year</option>
                            <option value="1">1st Year</option>
                            <option value="2">2nd Year</option>
                            <option value="3">3rd Year</option>
                            <option value="4">4th Year</option>
                          </select>
                        </div>
                        <div>
                          <label htmlFor={`branch_${n}`} className={label}>
                            Branch
                          </label>
                          <select
                            id={`branch_${n}`}
                            name={`branch_${n}`}
                            onChange={handleChange}
                            className={field}
                          >
                            <option value="">Choose Branch</option>
                            <option value="ece">ECE (T)</option>
                            <option value="mech">Mech (M)</option>
                            <option value="civil">Civil (C)</option>
                            <option value="cs">CS (R)</option>
                            <option value="eee">EEE (E)</option>
                            <option value="chem">Chem (H)</option>
                            <option value="arch">Arch (A)</option>
                            <option value="Cs Ai">CS AI</option>
                            <option value="electrical&computer">ERE</option>
                          </select>
                        </div>
                        <div>
                          <label htmlFor={`batch_${n}`} className={label}>
                            Batch
                          </label>
                          <select
                            id={`batch_${n}`}
                            name={`batch_${n}`}
                            onChange={handleChange}
                            className={field}
                          >
                            <option value="">Choose Batch</option>
                            <option value="A">A</option>
                            <option value="B">B</option>
                            <option value="C">C</option>
                          </select>
                        </div>
                      </fieldset>
                    );
                  }
                )}

              {eventType !== "competition" && (
                <label
                  htmlFor="isIEIMember"
                  className="flex min-h-11 cursor-pointer items-center justify-between gap-4 border border-cel-charcoal/15 px-3.5 py-2.5"
                >
                  <span className="text-sm text-cel-charcoal/85">
                    Are you an IEI Member?
                  </span>
                  <input
                    id="isIEIMember"
                    type="checkbox"
                    name="isIEIMember"
                    checked={formData.isIEIMember}
                    onChange={handleChange}
                    className="h-5 w-5 accent-cel-deep"
                  />
                </label>
              )}

              {formData.isIEIMember && (
                <div>
                  <label htmlFor="ieimembershipid" className={label}>
                    Membership ID
                  </label>
                  <input
                    id="ieimembershipid"
                    type="text"
                    name="ieimembershipid"
                    value={formData.ieimembershipid}
                    onChange={handleChange}
                    className={field}
                    required={formData.isIEIMember}
                  />
                </div>
              )}

              <div className="border-t border-cel-charcoal/15 pt-6 space-y-5">
                <h2 className="font-display text-2xl">Payment</h2>

                {activeQr && (
                  <div className="flex w-full flex-col items-center gap-4 border border-cel-charcoal/15 bg-cel-cream/60 p-4 sm:p-6">
                    <p className="text-lg font-semibold text-cel-charcoal">
                      Amount: ₹{amount}
                    </p>
                    <img
                      src={activeQr}
                      alt={`Payment QR code for ₹${amount}`}
                      width={260}
                      height={260}
                      className="w-full max-w-[260px] h-auto aspect-square object-contain border border-cel-charcoal/15 bg-white p-2"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="transactionScreenshot" className={label}>
                    Upload Payment Screenshot
                  </label>
                  <input
                    id="transactionScreenshot"
                    type="file"
                    name="transactionScreenshot"
                    onChange={handleFileUpload}
                    className="mt-2 block w-full min-h-11 text-sm text-cel-charcoal/80 file:mr-4 file:min-h-11 file:py-2.5 file:px-4 file:border-0 file:text-xs file:tracking-[0.18em] file:uppercase file:font-semibold file:bg-cel-yellow file:text-cel-charcoal hover:file:bg-cel-cream file:cursor-pointer"
                    required
                  />
                  {uploading && (
                    <p className="mt-2 text-sm text-cel-deep" role="status">
                      Uploading screenshot…
                    </p>
                  )}
                  {uploadError && (
                    <p className="mt-2 text-sm text-cel-deep font-medium" role="alert">
                      {uploadError}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="transactionid" className={label}>
                    Transaction ID
                  </label>
                  <input
                    id="transactionid"
                    type="text"
                    name="transactionid"
                    value={formData.transactionid}
                    onChange={handleChange}
                    className={field}
                    required
                  />
                </div>
              </div>

              <div className="border-t border-cel-charcoal/15 pt-6">
                <label htmlFor="referal_id" className={label}>
                  Referral ID (Optional)
                </label>
                <input
                  id="referal_id"
                  type="text"
                  name="referal_id"
                  value={formData.referal_id}
                  onChange={handleChange}
                  className={field}
                />
              </div>

              <p className="border-l-2 border-cel-deep bg-cel-cream/70 p-4 text-sm leading-relaxed text-cel-charcoal/85">
                Accommodation is available for non-TKMCE participants attending the
                event. If required, an additional fee will apply; the accommodation
                form will be shared later.
              </p>

              <button
                type="submit"
                disabled={uploading}
                className="cta-pill w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {uploading ? "Uploading…" : "Submit Registration"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default function RegisterForm() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-cel-cream text-cel-charcoal flex justify-center items-center p-6">
          <div className="loader-container">
            <div className="loader" />
          </div>
        </div>
      }
    >
      <RegisterContent />
    </Suspense>
  );
}
