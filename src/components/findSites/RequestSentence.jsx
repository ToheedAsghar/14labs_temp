import { Box } from "@mui/material";
import { colors } from "@/theme/tokens";

const Chosen = ({ children }) => <Box component="span" sx={{ borderBottom: `2px solid ${colors.tealRule}`, fontWeight: 600 }}>{children}</Box>;

// An example request to Find Sites; the parts a customer chooses are underlined.
const RequestSentence = ({ use, city, min, max }) => (
  <>
    We’re looking for a <Chosen>{use}</Chosen> in <Chosen>{city}</Chosen>, between <Chosen>{min}</Chosen> and <Chosen>{max}</Chosen> square feet.
  </>
);

export default RequestSentence;
