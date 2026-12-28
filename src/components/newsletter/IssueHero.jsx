import Link from "next/link";
import { Typography } from "@mui/material";
import SplitHero from "@/components/general/SplitHero";
import { formatPublishedDate, getNewsletter } from "@/services/dataService";
import { getReadingMinutes } from "@/services/newsService";

const { name } = getNewsletter();

// "A", "A and B", "A, B and C"
const joinNames = (names) => (names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`);

function IssueHero({ issue }) {
  return (
    <SplitHero title={issue.title} image={issue.cover}>
      <Typography sx={{ color: "text.body", "& a": { fontWeight: 600, textUnderlineOffset: "4px" } }}>
        {name} newsletter, issue {issue.number}.{" "}
        {/* Issues are written by our team, so the byline links to the team section. */}
        {issue.authors?.length > 0 && <>By <Link href="/about-us#team">{joinNames(issue.authors)}</Link>, </>}
        {formatPublishedDate(issue.date)}. {getReadingMinutes(issue)} minute read.
        {issue.checkedByAuthors && " Checked by the paper’s authors."}
      </Typography>
    </SplitHero>
  );
}

export default IssueHero;
