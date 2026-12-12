import PageTransition from "./components/PageTransition";

/**
 * A template re-mounts on every navigation (a layout does not), so it is where
 * the page-change animation lives. Nav and footer sit in the layout and stay put.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
