"use client";

import {
  FormEvent,
  useCallback,
  useEffect,
  useState,
} from "react";
import Image from "next/image";
import DatePicker from "react-datepicker";

import "react-datepicker/dist/react-datepicker.css";
import css from "./BookingModal.module.css";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({
  isOpen,
  onClose,
}: BookingModalProps) {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [isSuccess, setIsSuccess] = useState(false);
    const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const handleClose = useCallback(() => {
    setIsSuccess(false);
    setSelectedDate(null);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleClose]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!selectedDate) {
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);

    const bookingData = {
      name: formData.get("name"),
      phone: formData.get("phone"),
      date: selectedDate,
      message: formData.get("message"),
    };

    console.log(bookingData);

    form.reset();
    setSelectedDate(null);
    setIsSuccess(true);
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className={css.overlay}
      onMouseDown={handleClose}
      role="presentation"
    >
      <div
        className={css.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className={css.closeButton}
          onClick={handleClose}
          aria-label="Закрити модальне вікно"
        >
          <Image
            src="/icons/close.svg"
            alt=""
            width={16}
            height={16}
          />
        </button>

        {isSuccess ? (
          <div className={css.success}>
            <div className={css.successIcon} aria-hidden="true">
              ✓
            </div>

            <h2
              id="booking-modal-title"
              className={css.title}
            >
              Дякуємо!
            </h2>

            <p className={css.description}>
              Ваш запис успішно прийнято.
              <br />
              Ми зв&apos;яжемося з вами найближчим часом.
            </p>

            <button
              className={css.submitButton}
              type="button"
              onClick={handleClose}
            >
              Закрити
            </button>
          </div>
        ) : (
          <>
            <h2
              id="booking-modal-title"
              className={css.title}
            >
              Зворотний дзвінок
            </h2>

            <p className={css.description}>
              Залиште ваш номер, і ми вам передзвонимо
            </p>

            <form
              className={css.form}
              onSubmit={handleSubmit}
            >
              <label className={css.field}>
                <span className={css.label}>Ваше ім’я</span>

                <input
                  className={css.input}
                  type="text"
                  name="name"
                  placeholder="Введіть ім’я"
                  autoComplete="name"
                  required
                />
              </label>

              <label className={css.field}>
                <span className={css.label}>
                  Номер телефону
                </span>

                <input
                  className={css.input}
                  type="tel"
                  name="phone"
                  placeholder="+38 (___) ___-__-__"
                  autoComplete="tel"
                  required
                />
              </label>

              <label className={css.field}>
                <span className={css.label}>
                  Бажана дата
                </span>

                    <DatePicker
  selected={selectedDate}
  open={isCalendarOpen}
  onInputClick={() => setIsCalendarOpen(true)}
  onClickOutside={() => setIsCalendarOpen(false)}
  onChange={(date: Date | null) => {
    setSelectedDate(date);
    setIsCalendarOpen(false);
  }}
  minDate={new Date()}
  dateFormat="dd.MM.yyyy"
  placeholderText="Оберіть дату"
  className={css.input}
  wrapperClassName={css.datePickerWrapper}
  calendarClassName={css.calendar}
  popperClassName={css.datePickerPopper}
  name="date"
  required
/>
              </label>

              <label className={css.field}>
                <span className={css.label}>Коментар</span>

                <textarea
                  className={css.textarea}
                  name="message"
                  placeholder="Наприклад, бажаний час запису, послуга"
                  rows={3}
                />
              </label>

              <button
                className={css.submitButton}
                type="submit"
              >
                Записатись
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}