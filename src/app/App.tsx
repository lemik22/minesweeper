import "./App.css";
import { Settings } from "@/game-settings"
import { Game } from "@/game";
import { Container } from "@/ui/Container/Container";

export function App() {
  return (
    <>
      {/* <ErrorList /> */}
      <Container>
        <Settings />
      </Container>
      
      <Game />
    </>
  );
}
