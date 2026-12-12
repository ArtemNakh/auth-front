"use client";
import { Field, Form, Formik } from "formik";
import styles from "./login.module.css";
import Link from "next/link";

export default function LoginPage() {
  return (
    <>
      <div className={styles.background}>
        <h4 className={styles.company}>Your logo</h4>
        <Formik
          initialValues={{ username: "", login: "", password: "" }}
          onSubmit={({ username, login, password }) => {
            console.log(username, "/", login, "/", password);
          }}
        >
          <Form className={styles.loginCard}>
            <label htmlFor="username" className={styles.title}>
              Login
            </label>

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
        </Formik>
      </div>
    </>
  );
}
