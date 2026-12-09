import Section from "./Section";
import TrackList from "./TrackList";

export default function Tracks() {
  return (
    <Section
      id="tracks"
      eyebrow="Guides"
      title="Start with the basics."
      intro="One track at a time, in order. Tracks open as I finish writing them."
    >
      <TrackList />
    </Section>
  );
}
