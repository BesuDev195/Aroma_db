import { useEffect, useRef, useState } from 'react';
import { X, CalendarCheck, CheckCircle2, Users, Clock, Calendar, Phone } from 'lucide-react';

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  guests: '2',
  date: '',
  time: '19:00',
  notes: '',
};

export default function ReservationModal({ t, isOpen, onClose, prefilledDish = '', onNewReservation }) {
  const dialogRef = useRef(null);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (prefilledDish) {
        setFormData((prev) => ({
          ...prev,
          notes: `${t.modal.prefillPrefix} ${prefilledDish}.`,
        }));
      }
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen, prefilledDish, t.modal.prefillPrefix]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      setConfirmedBooking(null);
      onClose();
    };
    dialog.addEventListener('close', handleClose);

    let cleanupPointer = () => {};
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      const onPointerDown = (e) => {
        pressedOutside = outside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && outside(e)) {
          dialog.close();
        }
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanupPointer = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      cleanupPointer();
    };
  }, [onClose]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const booking = {
      id: `res-${Date.now()}`,
      ...formData,
      status: 'Pending',
      confirmationCode: `ARM-${Math.floor(1000 + Math.random() * 9000)}`,
    };
    setConfirmedBooking(booking);
    onNewReservation?.(booking);
  };

  const handleResetAndClose = () => {
    setFormData(INITIAL_FORM);
    setConfirmedBooking(null);
    dialogRef.current?.close();
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="reservation-dialog-title"
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-3xl border border-[#333333]/10 bg-white p-0 text-[#333333] shadow-2xl"
    >
      <div className="relative p-6 sm:p-8">
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close reservation dialog"
          className="absolute right-5 top-5 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#333333]/5 text-[#333333] transition-colors hover:bg-[#333333]/10"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {confirmedBooking ? (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#8BC53F]/15 text-[#679a26]">
              <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
            </div>
            <h1
              id="reservation-dialog-title"
              className="mt-5 font-display text-2xl font-bold text-[#333333] sm:text-3xl"
            >
              {t.modal.successTitle}
            </h1>
            <p className="mt-2 text-sm text-[#333333]/75">{t.modal.successSubtitle}</p>

            <div className="mt-6 space-y-2 rounded-2xl border border-[#333333]/10 bg-[#FAFAFA] p-5 text-left text-sm">
              <div className="flex justify-between">
                <span className="text-[#333333]/65">{t.modal.reference}</span>
                <span className="font-bold text-[#8BC53F]">{confirmedBooking.confirmationCode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#333333]/65">{t.modal.guestName}</span>
                <span className="font-semibold text-[#333333]">{confirmedBooking.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#333333]/65">{t.modal.phoneLabel}</span>
                <span className="font-semibold text-[#333333]">{confirmedBooking.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#333333]/65">{t.modal.partySize}</span>
                <span className="font-semibold text-[#333333]">
                  {confirmedBooking.guests} {t.modal.guestPlural}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#333333]/65">{t.modal.dateTime}</span>
                <span className="font-semibold text-[#333333]">
                  {confirmedBooking.date || 'Today'} — {confirmedBooking.time}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-6 w-full cursor-pointer rounded-full bg-[#8BC53F] px-6 py-3.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#74ab2c]"
            >
              {t.modal.done}
            </button>
          </div>
        ) : (
          <div>
            <div className="pr-10">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#8BC53F]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#5b8722]">
                <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {t.modal.badge}
              </span>
              <h1
                id="reservation-dialog-title"
                className="mt-3 font-display text-2xl font-bold text-[#333333] sm:text-3xl"
              >
                {t.modal.title}
              </h1>
              <p className="mt-1.5 text-sm text-[#333333]/70">{t.modal.subtitle}</p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="res-name" className="block text-xs font-bold uppercase tracking-wider text-[#333333]/80">
                  {t.modal.nameLabel}
                </label>
                <input
                  id="res-name"
                  name="name"
                  type="text"
                  required
                  autoFocus
                  autoComplete="name"
                  placeholder={t.modal.namePlaceholder}
                  value={formData.name}
                  onChange={handleChange}
                  className="mt-1.5 w-full rounded-xl border border-[#333333]/15 bg-[#FAFAFA] px-4 py-2.5 text-sm text-[#333333] transition-colors focus:border-[#8BC53F] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="res-phone" className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#333333]/80">
                    <Phone className="h-3.5 w-3.5 text-[#8BC53F]" aria-hidden="true" />
                    {t.modal.phoneLabel}
                  </label>
                  <input
                    id="res-phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder={t.modal.phonePlaceholder}
                    value={formData.phone}
                    onChange={handleChange}
                    className="mt-1.5 w-full rounded-xl border border-[#333333]/15 bg-[#FAFAFA] px-4 py-2.5 text-sm text-[#333333] transition-colors focus:border-[#8BC53F] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="res-email" className="block text-xs font-bold uppercase tracking-wider text-[#333333]/80">
                    {t.modal.emailLabel}
                  </label>
                  <input
                    id="res-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder={t.modal.emailPlaceholder}
                    value={formData.email}
                    onChange={handleChange}
                    className="mt-1.5 w-full rounded-xl border border-[#333333]/15 bg-[#FAFAFA] px-4 py-2.5 text-sm text-[#333333] transition-colors focus:border-[#8BC53F] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="res-guests" className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#333333]/80">
                    <Users className="h-3.5 w-3.5 text-[#8BC53F]" aria-hidden="true" />
                    {t.modal.guestsLabel}
                  </label>
                  <select
                    id="res-guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className="mt-1.5 w-full rounded-xl border border-[#333333]/15 bg-[#FAFAFA] px-3 py-2.5 text-sm text-[#333333] focus:border-[#8BC53F] focus:bg-white focus:outline-none"
                  >
                    <option value="1">1 {t.modal.guestSingular}</option>
                    <option value="2">2 {t.modal.guestPlural}</option>
                    <option value="4">4 {t.modal.guestPlural}</option>
                    <option value="6">6 {t.modal.guestPlural}</option>
                    <option value="8+">8+ {t.modal.guestPlural}</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="res-date" className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#333333]/80">
                    <Calendar className="h-3.5 w-3.5 text-[#8BC53F]" aria-hidden="true" />
                    {t.modal.dateLabel}
                  </label>
                  <input
                    id="res-date"
                    name="date"
                    type="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                    className="mt-1.5 w-full rounded-xl border border-[#333333]/15 bg-[#FAFAFA] px-3 py-2.5 text-sm text-[#333333] focus:border-[#8BC53F] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="res-time" className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#333333]/80">
                    <Clock className="h-3.5 w-3.5 text-[#8BC53F]" aria-hidden="true" />
                    {t.modal.timeLabel}
                  </label>
                  <input
                    id="res-time"
                    name="time"
                    type="time"
                    required
                    value={formData.time}
                    onChange={handleChange}
                    className="mt-1.5 w-full rounded-xl border border-[#333333]/15 bg-[#FAFAFA] px-3 py-2.5 text-sm text-[#333333] focus:border-[#8BC53F] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="res-notes" className="block text-xs font-bold uppercase tracking-wider text-[#333333]/80">
                  {t.modal.notesLabel}
                </label>
                <textarea
                  id="res-notes"
                  name="notes"
                  rows="2"
                  placeholder={t.modal.notesPlaceholder}
                  value={formData.notes}
                  onChange={handleChange}
                  className="mt-1.5 w-full rounded-xl border border-[#333333]/15 bg-[#FAFAFA] px-4 py-2 text-sm text-[#333333] focus:border-[#8BC53F] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold text-[#333333]/75 transition-colors hover:bg-[#333333]/5"
                >
                  {t.modal.cancel}
                </button>
                <button
                  type="submit"
                  className="cursor-pointer rounded-full bg-[#8BC53F] px-7 py-2.5 text-sm font-bold text-white shadow-md transition-all hover:bg-[#74ab2c]"
                >
                  {t.modal.confirm}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </dialog>
  );
}
