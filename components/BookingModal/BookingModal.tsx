"use client";

import {
  ChangeEvent,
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

interface FormValues {
  name: string;
  phone: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  date?: string;
  message?: string;
}

const initialFormValues: FormValues = {
  name: "",
  phone: "",
  message: "",
};

export default function BookingModal({
  isOpen,
  onClose,
}: BookingModalProps) {
  const [formValues, setFormValues] =
    useState<FormValues>(initialFormValues);

  const [selectedDate, setSelectedDate] =
    useState<Date | null>(null);

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSuccess, setIsSuccess] = useState(false);

  const [isCalendarOpen, setIsCalendarOpen] =
    useState(false);

  const resetForm = useCallback(() => {
    setFormValues(initialFormValues);
    setSelectedDate(null);
    setErrors({});
    setIsCalendarOpen(false);
  }, []);

  const handleClose = useCallback(() => {
    setIsSuccess(false);
    resetForm();
    onClose();
  }, [onClose, resetForm]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") {
        return;
      }

      if (isCalendarOpen) {
        setIsCalendarOpen(false);
        return;
      }

      handleClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown,
      );

      document.body.style.overflow = "";
    };
  }, [isOpen, isCalendarOpen, handleClose]);

  const validateForm = () => {
    const newErrors: FormErrors = {};

    const trimmedName = formValues.name.trim();
    const trimmedPhone = formValues.phone.trim();
    const trimmedMessage = formValues.message.trim();

    if (!trimmedName) {
      newErrors.name = "Введіть ваше ім’я";
    } else if (trimmedName.length < 2) {
      newErrors.name =
        "Ім’я повинно містити щонайменше 2 символи";
    } else if (trimmedName.length > 50) {
      newErrors.name =
        "Ім’я не повинно перевищувати 50 символів";
    } else if (
      !/^[А-Яа-яІіЇїЄєҐґA-Za-z'’\-\s]+$/.test(
        trimmedName,
      )
    ) {
      newErrors.name =
        "Ім’я може містити лише літери";
    }

    const phoneDigits = trimmedPhone.replace(/\D/g, "");

    if (!trimmedPhone) {
      newErrors.phone = "Введіть номер телефону";
    } else if (
      phoneDigits.length !== 10 &&
      phoneDigits.length !== 12
    ) {
      newErrors.phone =
        "Введіть коректний номер телефону";
    } else if (
      phoneDigits.length === 12 &&
      !phoneDigits.startsWith("380")
    ) {
      newErrors.phone =
        "Номер повинен починатися з +380";
    } else if (
      phoneDigits.length === 10 &&
      !phoneDigits.startsWith("0")
    ) {
      newErrors.phone =
        "Введіть номер у форматі 0XXXXXXXXX";
    }

    if (!selectedDate) {
      newErrors.date = "Оберіть бажану дату";
    } else {
      const today = new Date();

      today.setHours(0, 0, 0, 0);

      const chosenDate = new Date(selectedDate);

      chosenDate.setHours(0, 0, 0, 0);

      if (chosenDate < today) {
        newErrors.date =
          "Не можна обрати дату в минулому";
      }
    }

    if (trimmedMessage.length > 500) {
      newErrors.message =
        "Коментар не повинен перевищувати 500 символів";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;

    setFormValues((previousValues) => ({
      ...previousValues,
      [name]: value,
    }));

    setErrors((previousErrors) => ({
      ...previousErrors,
      [name]: undefined,
    }));
  };

  const handleDateChange = (date: Date | null) => {
    setSelectedDate(date);
    setIsCalendarOpen(false);

    setErrors((previousErrors) => ({
      ...previousErrors,
      date: undefined,
    }));
  };

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const isValid = validateForm();

    if (!isValid || !selectedDate) {
      return;
    }

    const bookingData = {
      name: formValues.name.trim(),
      phone: formValues.phone.trim(),
      date: selectedDate,
      message: formValues.message.trim(),
    };

    console.log(bookingData);

    resetForm();
    setIsSuccess(true);
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className={css.overlay}
      role="presentation"
      onMouseDown={handleClose}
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
            <div
              className={css.successIcon}
              aria-hidden="true"
            >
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
              Ми зв&apos;яжемося з вами найближчим
              часом.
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
              noValidate
            >
              <label className={css.field}>
                <span className={css.label}>
                  Ваше ім’я
                </span>

                <input
                  className={`${css.input} ${
                    errors.name ? css.inputError : ""
                  }`}
                  type="text"
                  name="name"
                  value={formValues.name}
                  onChange={handleInputChange}
                  placeholder="Введіть ім’я"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={
                    errors.name ? "name-error" : undefined
                  }
                />

                {errors.name && (
                  <span
                    id="name-error"
                    className={css.error}
                  >
                    {errors.name}
                  </span>
                )}
              </label>

              <label className={css.field}>
                <span className={css.label}>
                  Номер телефону
                </span>

                <input
                  className={`${css.input} ${
                    errors.phone ? css.inputError : ""
                  }`}
                  type="tel"
                  name="phone"
                  value={formValues.phone}
                  onChange={handleInputChange}
                  placeholder="+38 (___) ___-__-__"
                  autoComplete="tel"
                  inputMode="tel"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={
                    errors.phone ? "phone-error" : undefined
                  }
                />

                {errors.phone && (
                  <span
                    id="phone-error"
                    className={css.error}
                  >
                    {errors.phone}
                  </span>
                )}
              </label>

              <div className={css.field}>
                <label
                  className={css.label}
                  htmlFor="booking-date"
                >
                  Бажана дата
                </label>

                <DatePicker
                  id="booking-date"
                  selected={selectedDate}
                  open={isCalendarOpen}
                  onInputClick={() =>
                    setIsCalendarOpen(true)
                  }
                  onClickOutside={() =>
                    setIsCalendarOpen(false)
                  }
                  onChange={handleDateChange}
                  onCalendarClose={() =>
                    setIsCalendarOpen(false)
                  }
                  shouldCloseOnSelect
                  minDate={new Date()}
                  dateFormat="dd.MM.yyyy"
                  placeholderText="Оберіть дату"
                  className={`${css.input} ${
                    errors.date ? css.inputError : ""
                  }`}
                  wrapperClassName={
                    css.datePickerWrapper
                  }
                  calendarClassName={css.calendar}
                  popperClassName={css.datePickerPopper}
                  name="date"
                  autoComplete="off"
                  ariaInvalid={
                    errors.date ? "true" : "false"
                  }
                  ariaDescribedBy={
                    errors.date ? "date-error" : undefined
                  }
                />

                {errors.date && (
                  <span
                    id="date-error"
                    className={css.error}
                  >
                    {errors.date}
                  </span>
                )}
              </div>

              <label className={css.field}>
                <span className={css.label}>
                  Коментар
                </span>

                <textarea
                  className={`${css.textarea} ${
                    errors.message
                      ? css.inputError
                      : ""
                  }`}
                  name="message"
                  value={formValues.message}
                  onChange={handleInputChange}
                  placeholder="Наприклад, бажаний час запису, послуга"
                  rows={3}
                  maxLength={500}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message
                      ? "message-error"
                      : undefined
                  }
                />

                <span className={css.characterCount}>
                  {formValues.message.length}/500
                </span>

                {errors.message && (
                  <span
                    id="message-error"
                    className={css.error}
                  >
                    {errors.message}
                  </span>
                )}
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