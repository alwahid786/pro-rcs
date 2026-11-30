"use client";

// client component: iconify icons use hooks
import { contactSectionContent, type ContactDetailType } from "./data";
import MailIcon from "@iconify-react/pixelarticons/mail";
import MapIcon from "@iconify-react/pixelarticons/map";
import PhoneIcon from "@iconify-react/pixelarticons/phone";

const DETAIL_ICONS: Record<ContactDetailType, typeof PhoneIcon> = {
  phone: PhoneIcon,
  email: MailIcon,
  address: MapIcon,
};

const ContactDetails = () => {
  const { details } = contactSectionContent;

  return (
    <ul className="flex flex-col gap-3">
      {details.map((detail) => {
        const Icon = DETAIL_ICONS[detail.type];
        const content = (
          <>
            <Icon width="16" height="16" className="shrink-0 text-primary" aria-hidden />
            {detail.value}
          </>
        );
        return (
          <li key={detail.type} className="font-sans text-sm text-white/85">
            {detail.href ? (
              <a href={detail.href} className="flex items-center gap-3 hover:text-white">
                {content}
              </a>
            ) : (
              <span className="flex items-center gap-3">{content}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
};

export default ContactDetails;
