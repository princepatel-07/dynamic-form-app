import { motion } from "framer-motion";
import DynamicForm from "./components/DynamicForm";
import "./styles/form.css";

function App() {
  return (
    <div className="app-wrapper">
      {/* Animated Background */}
      <motion.div
        className="background-overlay"
        // initial={{ opacity: 0 }}
        // animate={{ opacity: 1 }}
        // transition={{ duration: 1 }}
      />

      {/* Main Content */}
      <motion.div
        className="app-container"
        // initial={{ y: 50, opacity: 0 }}
        // animate={{ y: 0, opacity: 1 }}
        // transition={{ duration: 0.6 }}
      >
        <DynamicForm />
      </motion.div>
    </div>
  );
}

export default App;

