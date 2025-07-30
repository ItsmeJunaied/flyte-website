/* eslint-disable @next/next/no-img-element */
"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";

type FooterContact = {
  title: string;
  logo_small: string;
  address: string;
  mobile1: string;
  mobile2: string;
  contact_email: string;
  feedback_email: string;
  fb: string;
  tw: string;
  ln: string;
  yt: string;
};

const FooterContact: React.FC<{ footerContact: FooterContact }> = ({ footerContact }) => {
  const { title, logo_small, address, mobile1, mobile2, contact_email, feedback_email, fb, tw, ln, yt } =
    footerContact || {};

  return (
    <div className="flex flex-col gap-4">
      <img className="w-[100px] h-[84px]" src={logo_small} alt={title} />
      <h6 className="-mt-3 lg:mt-0 footer-title text-neutral-100 opacity-100 text-base">Contact Us</h6>

      {/* Location */}
      <div className="max-w-[380px] flex flex-col gap-2">
        <h6 className="footer-title text-[#efefef] opacity-80">Location</h6>
        <p className="w-[85%] text-wrap link link-hover text-[#e0e0e0] text-sm font-normal">{address}</p>
      </div>

      {/* Success Logos */}
      <div className="grid grid-cols-3 gap-2">
        <Link
          href="https://www.goodfirms.co/company/flyte-solutions"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img className="h-[50px] w-full" src="/images/goodfirm.png" alt="GoodFirms Review" />
        </Link>
        {/* <iframe
          src="https://widget.clutch.co/widgets/get/2?ref_domain=clutch.co&uid=122766"
          width="200"
          height="50"
          style={{ border: "none", overflow: "hidden" }}
          scrolling="no"
          title="Clutch Reviews Widget"
        ></iframe> */}
        <div style={{ position: "relative", width: "200px", height: "50px" }}>
          <iframe
            src="https://widget.clutch.co/widgets/get/2?ref_domain=clutch.co&uid=122766"
            width="200"
            height="50"
            style={{ border: "none", overflow: "hidden" }}
            scrolling="no"
            title="Clutch Reviews Widget"
          ></iframe>
          <a
            href="https://clutch.co/profile/flyte-solutions"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              zIndex: 2,
            }}
          >
            {/* Empty anchor overlay */}
          </a>
        </div>
      </div>

      {/* ISO Logos */}
      <div className="flex gap-4">
        <img className="object-cover" src="/images/iso1.png" alt="ISO Logo-1" />
        <img className="object-cover" src="/images/iso2.png" alt="ISO Logo-2" />
        {/* D&B logo  */}
        {/* <Image
          width={74}
          height={37}
          unoptimized
          className=""
          src="/images/Untitled-design.png"
          alt="design rush logo"
        /> */}
        <Link
          href="https://www.designrush.com/agency/profile/flyte-solutions-ltd"
          className="flex items-center"
        >
          <Image
            width={149}
            height={50}
            unoptimized
            className=""
            src="/images/design-rush-2.png"
            alt="design rush logo"
          />
        </Link>
      </div>

      {/* Phone Numbers */}
      <div className="max-w-[380px] flex flex-col gap-2">
        <h6 className="footer-title text-[#F5F5F5] opacity-80">Phone</h6>
        <a href={`tell:${mobile1}`} className="link link-hover text-[#e0e0e0] text-sm font-normal">
          {mobile1}
        </a>
        <a href={`tell:${mobile2}`} className="link link-hover text-[#e0e0e0] text-sm font-normal">
          {mobile2}
        </a>
      </div>

      {/* Emails */}
      <div className="max-w-[380px] flex flex-col gap-2">
        <h6 className="footer-title text-[#F5F5F5] opacity-80">Email</h6>
        <a href={`mailto:${contact_email}`} className="link link-hover text-[#e0e0e0] text-sm font-normal">
          {contact_email}
        </a>
        <a href={`mailto:${feedback_email}`} className="link link-hover text-[#e0e0e0] text-sm font-normal">
          {feedback_email}
        </a>
      </div>

      {/* Social Links */}
      <div className="max-w-[380px] flex flex-col gap-2">
        <h6 className="footer-title text-[#F5F5F5] opacity-80">Follow Us</h6>
        <div className="flex flex-row gap-2 items-center">
          <a href={fb} target="_blank" rel="noopener noreferrer" className="text-[#e0e0e0] text-lg">
            <i className="fab fa-facebook"></i>
          </a>
          <a href={tw} target="_blank" rel="noopener noreferrer" className="text-[#e0e0e0] text-lg">
            <i className="fab fa-twitter"></i>
          </a>
          <a href={ln} target="_blank" rel="noopener noreferrer" className="text-[#e0e0e0] text-lg">
            <i className="fab fa-linkedin"></i>
          </a>
          <a href={yt} target="_blank" rel="noopener noreferrer" className="text-[#e0e0e0] text-lg">
            <i className="fab fa-youtube"></i>
          </a>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="max-w-[380px] flex flex-col gap-2 mt-5 lg:mt-10">
        <h6 className="footer-title text-[#F5F5F5] opacity-80">Payment Methods</h6>
        <div className="flex flex-row gap-2 items-center">
          <img src="/images/visa.png" alt="visa-payment-method" />
          <img src="/images/mastercard.png" alt="mastercard-payment-method" />
          <img src="/images/amex.png" alt="amex-payment-method" />
        </div>
      </div>
    </div>
  );
};

export default FooterContact;
