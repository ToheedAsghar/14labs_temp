"use client";

import Link from "next/link";
import { Box } from "@mui/material";

// A Next.js link with `sx`. In its own client file, because a server component
// can't pass `Link` to Box itself.
const LinkBox = (props) => <Box component={Link} {...props} />;

export default LinkBox;
