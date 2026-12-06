import React, { useState } from "react";
import Modal from "@mui/material/Modal";
import Fade from "@mui/material/Fade";
import Backdrop from "@mui/material/Backdrop";
import { Messages } from "../../../lib/config";
import { LoginInput, MemberInput } from "../../../lib/types/member";
import MemberService from "../../services/MemberService";
import { sweetErrorHandling, sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobal";

interface AuthenticationModalProps {
  signupOpen: boolean;
  loginOpen: boolean;
  handleSignupClose: () => void;
  handleLoginClose: () => void;
}

export default function AuthenticationModal(props: AuthenticationModalProps) {
  const { signupOpen, loginOpen, handleSignupClose, handleLoginClose } = props;
  const [memberNick, setMemberNick] = useState<string>("");
  const [memberPhone, setMemberPhone] = useState<string>("");
  const [memberPassword, setMemberPassword] = useState<string>("");
  const { setAuthMember } = useGlobals();

  /** HANDLERS **/
  const resetForm = () => {
    setMemberNick("");
    setMemberPhone("");
    setMemberPassword("");
  };

  const handleSignupRequest = async () => {
    try {
      const isFulfilled = memberNick !== "" && memberPhone !== "" && memberPassword !== "";
      if (!isFulfilled) throw new Error(Messages.error3);

      const signupInput: MemberInput = { memberNick, memberPhone, memberPassword };
      const member = new MemberService();
      const result = await member.signup(signupInput);

      // Saving authenticated member
      setAuthMember(result);
      handleSignupClose();
      resetForm();
      sweetTopSmallSuccessAlert(`Welcome to AliWatch, ${result.memberNick}!`, 1500);
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  const handleLoginRequest = async () => {
    try {
      const isFulfilled = memberNick !== "" && memberPassword !== "";
      if (!isFulfilled) throw new Error(Messages.error3);

      const loginInput: LoginInput = { memberNick, memberPassword };
      const member = new MemberService();
      const result = await member.login(loginInput);

      // Saving authenticated member
      setAuthMember(result);
      handleLoginClose();
      resetForm();
      sweetTopSmallSuccessAlert(`Welcome back, ${result.memberNick}!`, 1500);
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "Enter") return;
    if (signupOpen) handleSignupRequest().then();
    else if (loginOpen) handleLoginRequest().then();
  };

  const renderForm = (mode: "signup" | "login") => (
    <div className="aw-auth-card">
      <div className="aw-auth-image" style={{ backgroundImage: "url(/img/aw/about.jpg)" }}>
        <div className="caption">
          <span className="aw-eyebrow">AliWatch</span>
          <div>Watches worth passing on.</div>
        </div>
      </div>
      <div className="aw-auth-form">
        <h2>{mode === "signup" ? "Create your account" : "Welcome back"}</h2>
        <p className="sub">
          {mode === "signup"
            ? "Order watches, follow your orders and collect points."
            : "Sign in to see your orders and your basket."}
        </p>

        <label>Nick</label>
        <input value={memberNick} onChange={(e) => setMemberNick(e.target.value)} placeholder="Your nick" autoFocus />

        {mode === "signup" && (
          <>
            <label>Phone</label>
            <input value={memberPhone} onChange={(e) => setMemberPhone(e.target.value)} placeholder="+998 90 000 00 00" />
          </>
        )}

        <label>Password</label>
        <input
          type="password"
          value={memberPassword}
          onChange={(e) => setMemberPassword(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Password"
        />

        <button
          className="aw-btn solid"
          onClick={mode === "signup" ? handleSignupRequest : handleLoginRequest}
        >
          {mode === "signup" ? "Sign up" : "Login"} <span className="aw-arrow">→</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <Modal
        open={signupOpen}
        onClose={handleSignupClose}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{ backdrop: { timeout: 400 } }}
        className="aw-modal"
      >
        <Fade in={signupOpen}>{renderForm("signup")}</Fade>
      </Modal>

      <Modal
        open={loginOpen}
        onClose={handleLoginClose}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{ backdrop: { timeout: 400 } }}
        className="aw-modal"
      >
        <Fade in={loginOpen}>{renderForm("login")}</Fade>
      </Modal>
    </>
  );
}
