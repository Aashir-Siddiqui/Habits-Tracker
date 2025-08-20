import { Box, Container, Typography } from "@mui/material";
import AddHabitForm from "./AddHabitForm";
import AddFormList from "./AddFormList";

function App() {
  return (
    <Container>
      <Box>
        <Typography variant="h2" component="h1" gutterBottom align="center">
          Habit Tracker
        </Typography>
        <AddHabitForm />
        <AddFormList />
      </Box>
    </Container>
  );
}

export default App;
