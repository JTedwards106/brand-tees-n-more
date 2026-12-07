type OrderContactDetailsProps = {
  fullName: string;
  phoneNumber: string;
  email: string;
  onFullNameChange: (value: string) => void;
  onPhoneNumberChange: (value: string) => void;
  onEmailChange: (value: string) => void;
};

const fieldClassName =
  "h-12 w-full rounded-DEFAULT bg-surface-container-low px-space-md font-body-md text-body-md text-on-surface placeholder:text-outline focus:bg-surface-container focus:outline-none focus:ring-2 focus:ring-primary/40";

export function OrderContactDetails({
  fullName,
  phoneNumber,
  email,
  onFullNameChange,
  onPhoneNumberChange,
  onEmailChange,
}: OrderContactDetailsProps) {
  return (
    <section className="flex flex-col gap-space-md rounded-lg bg-surface-container-lowest p-space-md shadow-sm">
      <div className="flex items-center gap-space-xs">
        <i className="fa-solid fa-user text-primary" aria-hidden="true" />
        <h2 className="font-title-lg text-title-lg text-on-surface">
          Your contact details
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-space-md md:grid-cols-2">
        <div className="flex flex-col gap-1.5 md:col-span-2">
          <label
            className="font-label-md text-label-md text-on-surface"
            htmlFor="order-full-name"
          >
            Full name <span className="text-error">*</span>
          </label>
          <input
            id="order-full-name"
            autoComplete="name"
            className={fieldClassName}
            name="fullName"
            placeholder="e.g. Javaughn Campbell"
            required
            value={fullName}
            onChange={(event) => onFullNameChange(event.target.value)}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center justify-between gap-1">
            <label
              className="font-label-md text-label-md text-on-surface"
              htmlFor="order-phone"
            >
              Phone number <span className="text-error">*</span>
            </label>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-label-sm text-label-sm font-bold text-emerald-700">
              WhatsApp preferred
            </span>
          </div>
          <div className="flex h-12 items-center overflow-hidden rounded-DEFAULT bg-surface-container-low focus-within:ring-2 focus-within:ring-primary/40">
            <span className="shrink-0 px-space-sm font-label-md text-label-md text-secondary">
              🇯🇲 +1 876
            </span>
            <input
              id="order-phone"
              autoComplete="tel-national"
              className="h-full min-w-0 flex-1 bg-transparent pr-space-sm font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none"
              inputMode="tel"
              maxLength={14}
              minLength={7}
              name="phone"
              placeholder="555-0192"
              required
              type="tel"
              value={phoneNumber}
              onChange={(event) => onPhoneNumberChange(event.target.value)}
            />
          </div>
          <p className="font-body-sm text-body-sm text-secondary">
            Davine will message you here to confirm size and availability.
          </p>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            className="font-label-md text-label-md text-on-surface"
            htmlFor="order-email"
          >
            Email address{" "}
            <span className="font-body-sm text-body-sm font-normal text-secondary">
              (optional)
            </span>
          </label>
          <input
            id="order-email"
            autoComplete="email"
            className={fieldClassName}
            name="email"
            placeholder="you@example.com"
            type="email"
            value={email}
            onChange={(event) => onEmailChange(event.target.value)}
          />
        </div>
      </div>
    </section>
  );
}
