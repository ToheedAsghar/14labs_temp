import { Box } from "@mui/material";
import { HEADER_SPACE } from "@/theme/tokens";

// Room for the floating header at the top of a page's first section, inside its background.
const HeaderSpace = () => <Box aria-hidden="true" sx={{ height: HEADER_SPACE, flex: "0 0 auto" }} />;

export default HeaderSpace;
