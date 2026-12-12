"use client";
import { Field, Form, Formik, FormikErrors, FormikTouched } from "formik";
import Link from "next/link";
import styles from "./registration.module.css";
import * as Yup from "yup";
import { PostService } from "../PostService";
import { useState } from "react";

interface IRegistrationUser {
  username: string;
  login: string;
  password: string;
}

function getValidationSummary(
  errors: FormikErrors<IRegistrationUser>,
  touched: FormikTouched<IRegistrationUser>,
  showAll: boolean,
): string {
  const keys: (keyof IRegistrationUser)[] = ["username", "login", "password"];
  const messages = keys
    .filter((key) => (showAll || touched[key]) && Boolean(errors[key]))
    .map((key) => errors[key] as string);

  return messages.join(" • ");
}

export default function RegistrationPage() {
  const [apiError, setApiError] = useState<string>("");
  const [isErrorVisible, setIsErrorVisible] = useState<boolean>(false);
  const [showAllValidationErrors, setShowAllValidationErrors] =
    useState<boolean>(false);

  const OnSubmit = async (values: IRegistrationUser) => {
    try {
      setApiError("");
      setIsErrorVisible(false);
      setShowAllValidationErrors(false);
      const data = await PostService(values, "Auth/v1/registration");
      console.log("success", data);
      // toast.success("Успішна реєтрація!");
    } catch (err: any) {
      console.log("error", err);
      setApiError(
        err?.message ||
          err?.response?.data?.message ||
          "Невірний логін або пароль!",
      );
      setIsErrorVisible(true);
    }
  };

  const RegistrationSchema = Yup.object().shape({
    username: Yup.string()
      .required("Username must be")
      .min(4, "Username must be more 4 letters"),
    login: Yup.string().required("login must be"),
    password: Yup.string()
      .required("Password must be")
      .min(5, "Password must be more 5 symbols"),
  });

  const initAuth: IRegistrationUser = {
    username: "",
    login: "",
    password: "",
  };

  return (
    <>
      <div className={styles.background}>
        <h4 className={styles.company}>Your logo</h4>
        <Formik
          initialValues={initAuth}
          onSubmit={OnSubmit}
          validationSchema={RegistrationSchema}
        >
        {({ errors, touched, validateForm }) => {
            const validationText = getValidationSummary(
              errors,
              touched,
              showAllValidationErrors,
            );
            const activeErrorMessage =
              validationText ||
              apiError ||
              "Помилок наразі немає. Перевірте поля форми.";

            const handleAsteriskClick = async () => {
              // Якщо блок уже відкритий — ховаємо його
              if (isErrorVisible) {
                setIsErrorVisible(false);
                return;
              }

              // Якщо закритий — перевіряємо форму і відкриваємо
              await validateForm();
              setShowAllValidationErrors(true);
              setIsErrorVisible(true);
            };

            const handleHideError = () => {
              setIsErrorVisible(false);
            };

            const handleFormSubmit = async () => {
              const latestErrors = await validateForm();
              if (Object.keys(latestErrors).length > 0) {
                setShowAllValidationErrors(true);
                setIsErrorVisible(true);
              }
            };

            return (
              <Form
                className={styles.registerCard}
                onSubmitCapture={handleFormSubmit}
              >
                <div className={styles.cardHeader}>
                  <label htmlFor="username" className={styles.title}>
                    Login
                  </label>

                  <button
                    type="button"
                    onClick={handleAsteriskClick}
                    className={styles.asteriskButton}
                    aria-label="Показати або приховати текст помилки"
                    aria-expanded={isErrorVisible}
                    title="Показати або приховати помилку"
                  >
                    *
                  </button>
                </div>

                {isErrorVisible && (
                  <div className={styles.errorBox} role="alert">
                    {activeErrorMessage}
                  </div>
                )}

                <div className={styles.group}>
                  <label htmlFor="username" className={styles.label}>
                    Username
                  </label>
                  <Field
                    name="username"
                    id="username"
                    placeholder="username"
                    className={styles.input}
                  />
                </div>

                <div className={styles.group}>
                  <label htmlFor="login" className={styles.label}>
                    Login
                  </label>
                  <Field
                    id="login"
                    name="login"
                    placeholder="login"
                    className={styles.input}
                  />
                </div>

                <div className={styles.group}>
                  <label htmlFor="password" className={styles.label}>
                    Password
                  </label>
                  <Field
                    id="password"
                    name="password"
                    placeholder="password"
                    className={styles.input}
                  />
                </div>

                <Link href={"/login"} className={styles.accountHint}>
                  Already had account?
                </Link>

                <button type="submit" className={styles.submit}>
                  Register
                </button>
              </Form>
            );
          }}
        </Formik>
      </div>
    </>
  );
}
