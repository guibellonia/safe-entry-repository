"use client";
import React from "react";
import { StyledButton, StyledLoader, StyledText } from "./styles";
import { ButtonProps } from "./types";

export default function Button({
  color = "primary",
  text,
  type,
  isLoading,
  disabled,
  onClick,
  icon,
  style,
}: ButtonProps) {
  return (
    <StyledButton
      color={color}
      onClick={onClick}
      type={type}
      disabled={disabled}
      style={style}
    >
      {isLoading ? (
        <StyledLoader icon={"tdesign:load"} fontSize={16} />
      ) : (
        <>
          {icon && icon}
          <StyledText>{text}</StyledText>
        </>
      )}
    </StyledButton>
  );
}
