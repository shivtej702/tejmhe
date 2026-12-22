import { createContext, useCallback, useContext, useMemo, useState } from "react";
import EnquiryModal from "./EnquiryModal";

const EnquiryContext = createContext(null);

export function useEnquiry() {
  return useContext(EnquiryContext);
}

export default function EnquiryProvider({ children }) {
  const [state, setState] = useState({ open: false, kind: "quick", prefill: null });

  const openEnquiry = useCallback((kind = "quick", prefill = null) => {
    setState({ open: true, kind, prefill });
  }, []);

  const closeEnquiry = useCallback(() => {
    setState((s) => ({ ...s, open: false }));
  }, []);

  const value = useMemo(() => ({ openEnquiry, closeEnquiry }), [openEnquiry, closeEnquiry]);

  return (
    <EnquiryContext.Provider value={value}>
      {children}
      <EnquiryModal open={state.open} kind={state.kind} prefill={state.prefill} onClose={closeEnquiry} />
    </EnquiryContext.Provider>
  );
}
