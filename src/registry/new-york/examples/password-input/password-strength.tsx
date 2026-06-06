import {
  PasswordInput,
  PasswordInputStrengthChecker,
} from "@/registry/new-york/items/password-input/components/password-input"

export default function PasswordInputStrength() {
  return (
    <PasswordInput>
      <PasswordInputStrengthChecker />
    </PasswordInput>
  )
}
