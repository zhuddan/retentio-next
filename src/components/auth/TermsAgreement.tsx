'use client'

import { Checkbox, Description, Label } from '@heroui/react'
import AppLink from '@/components/app/AppLink'

interface TermsAgreementProps {
  defaultSelected?: boolean
  onChange?: (selected: boolean) => void
}

export default function TermsAgreement({
  defaultSelected,
  onChange,
}: TermsAgreementProps) {
  return (
    <Description
      className="text-small flex items-center"
    >
      <Checkbox
        name="terms"
        id="basic-terms"
        value="true"
        defaultSelected={defaultSelected}
        variant="secondary"
        onChange={onChange}
      >
        <Checkbox.Control>
          <Checkbox.Indicator />
        </Checkbox.Control>
        <Checkbox.Content>
          <Label htmlFor="basic-terms" className="hover:cursor-pointer">
            <span>
              我同意
            </span>
            <AppLink
              onClick={(e) => e.stopPropagation()}
              className="text-small hover:cursor-pointer"
              isActive
              target="_blank"
              href="/terms"
            >
              服务条款
            </AppLink>
            <span>
              和
            </span>
            <AppLink
              onClick={(e) => e.stopPropagation()}
              className="text-small hover:cursor-pointer"
              isActive
              target="_blank"
              href="/privacy"
            >
              隐私政策
            </AppLink>
          </Label>
        </Checkbox.Content>
      </Checkbox>
    </Description>
  )
}
