import Link from "next/link";
import Icon from "./Icon";

/** Top of the admin sidebar; links back to the dashboard. */
export default function NavBrand() {
  return (
    <Link href="/admin" className="nav-brand">
      <Icon />
      Nasif Jihan
    </Link>
  );
}
