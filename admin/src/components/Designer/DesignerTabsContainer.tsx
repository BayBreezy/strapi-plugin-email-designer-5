import { Box, Tabs } from "@strapi/design-system";
import { EditorRef } from "react-email-editor";
import { useTr } from "../../hooks/useTr";
import { EmailConfig, EmailTemplate } from "../../types";
import VersionHistoryTab from "../VersionHistoryTab";
import DesignerHTMLEditor from "./DesignerHTMLEditor";
import DesignerTextEditor from "./DesignerTextEditor";

interface DesignerTabsContainerProps {
  mode: "html" | "text" | "history";
  isCore: boolean;
  templateId?: string;
  templateData?: EmailTemplate;
  bodyText: string;
  emailEditorRef: React.RefObject<EditorRef>;
  editorOptions?: EmailConfig;
  serverConfigLoaded: boolean;
  onModeChange: (mode: "html" | "text" | "history") => void;
  onBodyTextChange: (text: string) => void;
  onHTMLEditorLoad: () => void;
  onVersionRestore: () => void;
}

const DesignerTabsContainer = ({
  mode,
  isCore,
  templateId,
  templateData,
  bodyText,
  emailEditorRef,
  editorOptions,
  serverConfigLoaded,
  onModeChange,
  onBodyTextChange,
  onHTMLEditorLoad,
  onVersionRestore,
}: DesignerTabsContainerProps) => {
  const translate = useTr();

  const showHistory =
    serverConfigLoaded && editorOptions?.enableVersioning !== false && !isCore && templateId !== "new";
  // A stale `?tab=history` must not leave the user on an empty tab when versioning is disabled
  const activeMode = mode === "history" && serverConfigLoaded && !showHistory ? "html" : mode;

  const handleTabChange = (selected: "html" | "text" | "history") => {
    onModeChange(selected);

    if (selected === "text" && !bodyText && templateData?.bodyHtml) {
      // Generate text from HTML if bodyText is empty
      emailEditorRef.current?.editor?.exportHtml((data: any) => {
        // DOMParser does not run scripts or load resources, unlike assigning to innerHTML
        const doc = new DOMParser().parseFromString(data.html ?? "", "text/html");
        onBodyTextChange(doc.body.textContent ?? "");
      });
    }
  };

  return (
    <Box style={{ flex: 1, display: "flex", height: "calc(100dvh - 80px)" }}>
      <Tabs.Root
        value={activeMode}
        onValueChange={(selected: string) => handleTabChange(selected as "html" | "text" | "history")}
      >
        <Tabs.List aria-label="Switch between the html, text and history design">
          <Tabs.Trigger value="html">{translate("designer.tab.html")}</Tabs.Trigger>
          <Tabs.Trigger value="text">{translate("designer.tab.text")}</Tabs.Trigger>
          {showHistory && <Tabs.Trigger value="history">{translate("designer.tab.history")}</Tabs.Trigger>}
        </Tabs.List>

        <Tabs.Content style={{ height: "calc(100vh - 160px)" }} value="html">
          <DesignerHTMLEditor
            emailEditorRef={emailEditorRef}
            editorOptions={editorOptions}
            serverConfigLoaded={serverConfigLoaded}
            onLoad={onHTMLEditorLoad}
          />
        </Tabs.Content>

        <Tabs.Content style={{ height: "calc(100vh - 160px)", padding: "20px" }} value="text">
          <DesignerTextEditor bodyText={bodyText} onChange={onBodyTextChange} />
        </Tabs.Content>

        {showHistory && (
          <Tabs.Content style={{ height: "calc(100vh - 160px)", overflow: "auto" }} value="history">
            <VersionHistoryTab templateId={templateId || ""} onVersionRestore={onVersionRestore} />
          </Tabs.Content>
        )}
      </Tabs.Root>
    </Box>
  );
};

export default DesignerTabsContainer;
