import ResumeView from "./resume-view";
import { config } from "@/data/config";

export const metadata = {
  title: `CV / Resume | ${config.author}`,
  description: `Curriculum Vitae placeholder and download instructions for ${config.author}.`,
};

export default function ResumePage() {
  return <ResumeView />;
}
