import { SectionDates } from "@Widgets/section/ui/SectionDates";
import { data } from "../../../shared/data";
import styles from "./styles.module.scss";

export const Page = () => (
    <main className={styles.page}>
        <SectionDates data={data} />
    </main>
);
