// Somehow tracking all speakers is the only thing that avoids breakage
// when (un)connecting an HDMI output with a speaker

import Wp from "gi://AstalWp";
import { createState } from "gnim";

const audio = Wp.get_default().audio;

const [muted, setMuted] = createState(false);
const [volume, setVolume] = createState(0);

let speakers: Array<[Wp.Endpoint, number, number, number]> = [];

const ifDefaultUpdate = (speaker: Wp.Endpoint) => {
	if (speaker.isDefault) {
		setMuted(speaker.mute);
		setVolume(speaker.volume);
	}
};

const onSpeakersChanged = () => {
	speakers.forEach(
		([speaker, muteHandler, volumeHandler, isDefaultHandler]) => {
			speaker.disconnect(muteHandler);
			speaker.disconnect(volumeHandler);
			speaker.disconnect(isDefaultHandler);
		}
	);

	audio.speakers?.forEach((speaker) => ifDefaultUpdate(speaker));
	speakers =
		audio.speakers?.map((speaker) => [
			speaker,
			speaker.connect("notify::mute", () => ifDefaultUpdate(speaker)),
			speaker.connect("notify::volume", () => ifDefaultUpdate(speaker)),
			speaker.connect("notify::is-default", () => ifDefaultUpdate(speaker)),
		]) ?? [];
};

onSpeakersChanged();
audio.connect("notify::speakers", onSpeakersChanged);

export { muted as audioMuted, volume as audioVolume };
