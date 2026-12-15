export default function DisclaimerBox() {
  return (
    <div className="panel-card mx-3 mb-4 px-3 py-3 text-left sm:mx-auto sm:max-w-2xl">
      <h2 className="mb-1 text-center text-sm font-black text-brand-navy">
        &mdash;: Disclaimer :&mdash;
      </h2>
      <p className="text-xs leading-relaxed text-brand-navy/80">
        This site is a student UI/frontend project built to practice
        reusable React and Next.js components. Every number, chart and
        &ldquo;live&rdquo; result on this page is generated locally in the
        browser from a placeholder data generator &mdash; nothing here is
        fetched from, or connected to, any real betting or gambling
        service, and no account, payment or betting functionality exists
        anywhere on the site.
      </p>
    </div>
  );
}
