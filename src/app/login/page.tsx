"use client";
import { Field, Form, Formik, FormikErrors, FormikTouched } from "formik";
import styles from "./login.module.css";
import Link from "next/link";
import { useState } from "react";
import * as Yup from "yup";

interface ILoginUser {
  login: string;
  password: string;
}

function getValidationSummary(
  errors: FormikErrors<ILoginUser>,
  touched: FormikTouched<ILoginUser>,
  showAll: boolean,
): string {
  const keys: (keyof ILoginUser)[] = ["login", "password"];
  const messages = keys
    .filter((key) => (showAll || touched[key]) && Boolean(errors[key]))
    .map((key) => errors[key] as string);

  return messages.join(" • ");
}

export default function LoginPage() {
  const [apiError, setApiError] = useState<string>("");
  const [isErrorVisible, setIsErrorVisible] = useState<boolean>(false);
  const [showAllValidationErrors, setShowAllValidationErrors] =
    useState<boolean>(false);
  const LoginSchema = Yup.object().shape({
    login: Yup.string().required("Login must be"),
    password: Yup.string()
      .required("Password must be")
      .min(5, "Password must be more 5 symbols"),
  });

  const initLogin: ILoginUser = {
    login: "",
    password: "",
  };

  const handleLoginSubmit = async (values: ILoginUser) => {
    try {
      setApiError("");
      setIsErrorVisible(false);
      setShowAllValidationErrors(false);
      console.log(values.login, "/", values.password);
      // Якщо підключатимете бекенд:
      // const data = await PostService(values, "Auth/v1/login");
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

  return (
    <>
      <div className={styles.background}>
        <h4 className={styles.company}>Your logo</h4>
      <Formik
          initialValues={initLogin}
          validationSchema={LoginSchema}
          onSubmit={handleLoginSubmit}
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
              if (isErrorVisible) {
                setIsErrorVisible(false);
                return;
              }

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
                className={styles.loginCard}
                onSubmitCapture={handleFormSubmit}
              >
                <div className={styles.cardHeader}>
                  <label htmlFor="login" className={styles.title}>
                    Login
                  </label>

                  <button
                    type="button"
                    onClick={handleAsteriskClick}
                    className={styles.asteriskButton}
                    aria-label={
                      isErrorVisible
                        ? "Приховати текст помилки"
                        : "Показати текст помилки"
                    }
                    aria-expanded={isErrorVisible}
                    title={
                      isErrorVisible ? "Приховати помилку" : "Показати помилку"
                    }
                  >
                    *
                  </button>
                </div>

                {isErrorVisible && (
                  <div className={styles.errorBox} role="alert">
                    <span>{activeErrorMessage}</span>
                    <button
                      type="button"
                      onClick={handleHideError}
                      className={styles.closeErrorButton}
                      aria-label="Закрити повідомлення про помилку"
                      title="Закрити"
                    >
                      ×
                    </button>
                  </div>
                )}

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

                <Link href={"/registration"} className={styles.accountHint}>
                  Registration
                </Link>

                <button type="submit" className={styles.submit}>
                  Sign in
                </button>
              </Form>
            );
          }}
        </Formik>
      </div>
    </>
  );
}
