import React from 'react';
import { GitHub, LinkedIn } from '@mui/icons-material'
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import MenuIcon from '@mui/icons-material/Menu';
import { Box, IconButton, Typography } from '@mui/material';

export default function Header() {
  const id = React.useId();
  const buttonId = `${id}-button`;
  const menuId = `${id}-menu`;
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  return (
  <div className="flex justify-between items-center  pt-5 pb-3 border-b">
  {/* Logo */}
  <Typography>
    NIKITA DHAR
  </Typography>

  {/* Desktop Navigation */}
  <nav className="hidden md:flex gap-10">
    <a href="#about">About</a>
    <a href="#skills">Skills</a>
    <a href="#experiance">Experience</a>
    <a href="#projects">Projects</a>
    <a href="#education">Education</a>
    <a href="#contacts">Contacts</a>
  </nav>

  {/* Desktop Social Icons */}
  <div className="hidden md:flex">
    <a
      href="https://github.com/nikitadhar"
      target="_blank"
      rel="noopener noreferrer"
    >
      <GitHub />
    </a>

    <a
      href="https://www.linkedin.com/in/nikitadhar8/"
      target="_blank"
      rel="noopener noreferrer"
      className="ml-2"
    >
      <LinkedIn />
    </a>
  </div>

  {/* Mobile Menu */}
  <Box className="md:hidden">
    <IconButton
      id={buttonId}
      aria-controls={open ? menuId : undefined}
      aria-haspopup="true"
      aria-expanded={open ? "true" : undefined}
      onClick={handleClick}
      sx={{ color: "white" }}
    >
      <MenuIcon />
    </IconButton>

    <Menu
      id={menuId}
      anchorEl={anchorEl}
      open={open}
      onClose={handleClose}
      slotProps={{
        list: {
          "aria-labelledby": buttonId,
        },
      }}
    >
      <MenuItem onClick={handleClose}>
        <a href="#about">About</a>
      </MenuItem>

      <MenuItem onClick={handleClose}>
        <a href="#skills">Skills</a>
      </MenuItem>

      <MenuItem onClick={handleClose}>
        <a href="#experiance">Experience</a>
      </MenuItem>

      <MenuItem onClick={handleClose}>
        <a href="#projects">Projects</a>
      </MenuItem>

      <MenuItem onClick={handleClose}>
        <a href="#education">Education</a>
      </MenuItem>
       <MenuItem onClick={handleClose}>
        <a href="#contacts">Contacts</a>
      </MenuItem>

      <MenuItem>
        <a
          href="https://github.com/nikitadhar"
          target="_blank"
          rel="noopener noreferrer"
        >
          <GitHub />
        </a>

        <a
          href="https://www.linkedin.com/in/nikitadhar8/"
          target="_blank"
          rel="noopener noreferrer"
          className="ml-3"
        >
          <LinkedIn />
        </a>
      </MenuItem>
    </Menu>
  </Box>
</div>
  )
}
