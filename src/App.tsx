import { Disclosure } from "./components/Disclosure";
import { Tabs } from "./components/Tabs";
import { Modal } from "./components/Modal";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Tabs as ShadTabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main>
      <h1>Playground</h1>
      <Disclosure title="What is this?">
        <p>A disclosure built by hand.</p>
      </Disclosure>
      <Tabs
        tabs={[
          { label: "One", content: <p>First panel</p> },
          { label: "Two", content: <p>Second panel</p> },
          { label: "Three", content: <p>Third panel</p> },
        ]}
      />
      <button type="button" onClick={() => setModalOpen(true)}>
        Open modal
      </button>
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Hello">
        <p>This is a modal.</p>
        <input type="text" placeholder="Type here" />
      </Modal>

      <h2>shadcn versions</h2>

      <Dialog>
        <DialogTrigger>Open shadcn dialog</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Hello</DialogTitle>
            <DialogDescription>This is shadcn's dialog.</DialogDescription>
          </DialogHeader>
          <input type="text" placeholder="Type here" />
        </DialogContent>
      </Dialog>

      <ShadTabs defaultValue="one">
        <TabsList>
          <TabsTrigger value="one">One</TabsTrigger>
          <TabsTrigger value="two">Two</TabsTrigger>
          <TabsTrigger value="three">Three</TabsTrigger>
        </TabsList>
        <TabsContent value="one">First panel</TabsContent>
        <TabsContent value="two">Second panel</TabsContent>
        <TabsContent value="three">Third panel</TabsContent>
      </ShadTabs>
    </main>
  );
}
