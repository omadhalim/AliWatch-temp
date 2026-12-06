import React, { useState } from "react";
import { MemberUpdateInput } from "../../../lib/types/member";
import { sweetErrorHandling, sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";
import { Messages, imageUrl } from "../../../lib/config";
import MemberService from "../../services/MemberService";
import { useGlobals } from "../../hooks/useGlobal";

const VALID_IMAGE_TYPES = ["image/jpg", "image/jpeg", "image/png", "image/webp"];

export function Settings() {
  const { authMember, setAuthMember } = useGlobals();
  const [memberImage, setMemberImage] = useState<string>(
    authMember?.memberImage ? imageUrl(authMember.memberImage) : "/icons/default-user.svg"
  );
  const [memberUpdateInput, setMemberUpdateInput] = useState<MemberUpdateInput>({
    memberNick: authMember?.memberNick,
    memberPhone: authMember?.memberPhone,
    memberAddress: authMember?.memberAddress,
    memberDesc: authMember?.memberDesc,
  });

  /** HANDLERS **/
  const change = (field: keyof MemberUpdateInput) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { value } = e.target;
    setMemberUpdateInput((prev) => ({ ...prev, [field]: value }));
  };

  const handleImageViewer = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!VALID_IMAGE_TYPES.includes(file.type)) {
      sweetErrorHandling(new Error(Messages.error5)).then();
      return;
    }
    setMemberUpdateInput((prev) => ({ ...prev, memberImage: file }));
    setMemberImage(URL.createObjectURL(file));
  };

  const handleSubmitButton = async () => {
    try {
      if (!authMember) throw new Error(Messages.error2);
      if (!memberUpdateInput.memberNick || !memberUpdateInput.memberPhone)
        throw new Error(Messages.error3);

      const member = new MemberService();
      const result = await member.updateMember(memberUpdateInput);
      setAuthMember(result);
      await sweetTopSmallSuccessAlert("Saved successfully!", 900);
    } catch (err) {
      console.log("handleSubmitButton", err);
      sweetErrorHandling(err).then();
    }
  };

  return (
    <div className="aw-settings">
      <div className="aw-settings-photo">
        <img src={memberImage} alt="" />
        <div>
          <label className="aw-btn small" htmlFor="member-image">
            Change photo
          </label>
          <input id="member-image" type="file" hidden onChange={handleImageViewer} />
          <div className="hint">JPG, PNG or WEBP</div>
        </div>
      </div>

      <div className="aw-form-row">
        <div className="aw-field">
          <label>Nick</label>
          <input value={memberUpdateInput.memberNick ?? ""} onChange={change("memberNick")} />
        </div>
        <div className="aw-field">
          <label>Phone</label>
          <input value={memberUpdateInput.memberPhone ?? ""} onChange={change("memberPhone")} />
        </div>
      </div>

      <div className="aw-field">
        <label>Delivery address</label>
        <input
          value={memberUpdateInput.memberAddress ?? ""}
          placeholder="City, street, house"
          onChange={change("memberAddress")}
        />
      </div>

      <div className="aw-field">
        <label>About me</label>
        <textarea
          value={memberUpdateInput.memberDesc ?? ""}
          placeholder="Your favourite watches, your style…"
          onChange={change("memberDesc")}
        />
      </div>

      <button className="aw-btn solid" onClick={handleSubmitButton}>
        Save changes <span className="aw-arrow">→</span>
      </button>
    </div>
  );
}
