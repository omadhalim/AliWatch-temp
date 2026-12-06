import React from "react";
import { NavLink } from "react-router-dom";
import ListItemIcon from "@mui/material/ListItemIcon";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Logout from "@mui/icons-material/Logout";
import PersonOutline from "@mui/icons-material/PersonOutline";
import AliWatchLogo from "../brand/AliWatchLogo";
import Basket from "./Basket";
import { CartItem } from "../../../lib/types/search";
import { useGlobals } from "../../hooks/useGlobal";
import { imageUrl } from "../../../lib/config";

export interface NavbarProps {
  cartItems: CartItem[];
  onAdd: (item: CartItem) => void;
  onRemove: (item: CartItem) => void;
  onDelete: (item: CartItem) => void;
  onDeleteAll: () => void;
  setSignupOpen: (isOpen: boolean) => void;
  setLoginOpen: (isOpen: boolean) => void;
  handleLogoutClick: (e: React.MouseEvent<HTMLElement>) => void;
  anchorEl: HTMLElement | null;
  handleCloseLogout: () => void;
  handleLogoutRequest: () => void;
}

/** Logo, links, basket and account — shared by HomeNavbar and OtherNavbar */
export default function TopBar(props: NavbarProps) {
  const {
    cartItems,
    onAdd,
    onRemove,
    onDelete,
    onDeleteAll,
    setSignupOpen,
    setLoginOpen,
    handleLogoutClick,
    anchorEl,
    handleCloseLogout,
    handleLogoutRequest,
  } = props;
  const { authMember } = useGlobals();

  return (
    <div className="aw-topbar">
      <NavLink to="/">
        <AliWatchLogo />
      </NavLink>

      <nav className="aw-links">
        <NavLink exact to="/" activeClassName="active">
          Home
        </NavLink>
        <NavLink to="/products" activeClassName="active">
          Watches
        </NavLink>
        {authMember && (
          <NavLink to="/orders" activeClassName="active">
            Orders
          </NavLink>
        )}
        {authMember && (
          <NavLink to="/member-page" activeClassName="active">
            My Page
          </NavLink>
        )}
        <NavLink to="/help" activeClassName="active">
          Help
        </NavLink>
      </nav>

      <div className="aw-actions">
        <Basket
          cartItems={cartItems}
          onAdd={onAdd}
          onRemove={onRemove}
          onDelete={onDelete}
          onDeleteAll={onDeleteAll}
        />
        {!authMember ? (
          <>
            <button className="aw-login-link" onClick={() => setLoginOpen(true)}>
              Login
            </button>
            <button className="aw-signup-btn" onClick={() => setSignupOpen(true)}>
              Sign Up
            </button>
          </>
        ) : (
          <button className="aw-avatar-btn" aria-haspopup="true" onClick={handleLogoutClick}>
            <img
              className="aw-avatar"
              src={authMember.memberImage ? imageUrl(authMember.memberImage) : "/icons/default-user.svg"}
              alt={authMember.memberNick}
            />
          </button>
        )}
      </div>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleCloseLogout}
        onClick={handleCloseLogout}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        slotProps={{ paper: { sx: { mt: 1, minWidth: 180 } } }}
      >
        <MenuItem component={NavLink} to="/member-page">
          <ListItemIcon>
            <PersonOutline fontSize="small" />
          </ListItemIcon>
          My Page
        </MenuItem>
        <MenuItem onClick={handleLogoutRequest}>
          <ListItemIcon>
            <Logout fontSize="small" sx={{ color: "var(--aw-accent)" }} />
          </ListItemIcon>
          Logout
        </MenuItem>
      </Menu>
    </div>
  );
}
