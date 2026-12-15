import Gtk from "gi://Gtk?version=4.0";
import { SCROLL_HEIGHT } from "./QuickSettings";
import { createBinding, For } from "gnim";
import Clipboard, {
	ClipboardEntry,
	ClipboardTextEntry,
} from "../services/Clipboard";
import Pango from "gi://Pango?version=1.0";

const clipboard = Clipboard.get_default();

export const ClipboardIndicator = () => (
	<Gtk.Image class="Indicator" iconName="copy" />
);

type ClipboardPageTextEntryProps = {
	content: ClipboardTextEntry;
};

const ClipboardPageTextEntry = ({
	content: { text },
}: ClipboardPageTextEntryProps) => (
	<Gtk.Label
		wrapMode={Pango.WrapMode.WORD_CHAR}
		ellipsize={Pango.EllipsizeMode.END}
		overflow={Gtk.Overflow.HIDDEN}
		xalign={0}
		label={text}
		lines={3}
		wrap
		vexpand
	/>
);

type ClipboardPageEntryProps = {
	entry: ClipboardEntry;
};

const ClipboardPageEntry = ({ entry }: ClipboardPageEntryProps) => {
	let content;
	if (entry.content.kind === "text") {
		content = <ClipboardPageTextEntry content={entry.content} />;
	} else {
		throw "Unknown clipboard entry kind";
	}

	return (
		<button
			onClicked={() => clipboard.copy(entry.id)}
			class="ClipboardPageEntry"
			vexpand
		>
			{content}
		</button>
	);
};

export const ClipboardPage = () => (
	<box
		$type="named"
		name="clipboard_page"
		class="Page ClipboardPage"
		orientation={Gtk.Orientation.VERTICAL}
	>
		<box class="PageHeader">
			<label class="Label" label="Clipboard" />
		</box>
		<scrolledwindow
			propagateNaturalHeight
			maxContentHeight={SCROLL_HEIGHT}
			vscrollbarPolicy={Gtk.PolicyType.AUTOMATIC}
			hscrollbarPolicy={Gtk.PolicyType.NEVER}
		>
			<box orientation={Gtk.Orientation.VERTICAL}>
				<For each={createBinding(clipboard, "entries")}>
					{(entry: ClipboardEntry) => <ClipboardPageEntry entry={entry} />}
				</For>
			</box>
		</scrolledwindow>
	</box>
);
