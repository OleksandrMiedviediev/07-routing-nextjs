import { connection } from "next/server";
import css from "./Footer.module.css";

export default async function Footer() {
  await connection();
  return (
    <footer className={css.footer}>
      <div className={css.content}>
        <p>© {new Date().getFullYear()} NoteHub. All rights reserved.</p>
        <div className={css.wrap}>
          <p>Developer: Oleksandr Medvediev</p>
          <p>
            Contact us: <a href="mailto:miedviedievbasket@icloud.com">mail</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
