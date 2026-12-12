"use client";
import { Field, Form, Formik } from "formik";
import Link from "next/link";
import styles from "./registration.module.css";

export default function RegistrationPage() {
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
          <Form className={styles.registerCard}>
            <label htmlFor="username" className={styles.title}>
              Login
            </label>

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
        </Formik>
      </div>
    </>
  );
}
