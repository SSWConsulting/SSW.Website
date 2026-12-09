"use client";

import classNames from "classnames";
import dayjs from "dayjs";
import timezone from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";
import { memo, useEffect, useState } from "react";
import { BiChevronRightCircle } from "@react-icons/all-files/bi/BiChevronRightCircle";

import { tinaField } from "tinacms/dist/react";
import layoutData from "../../content/global/index.json";
import { CustomLink } from "../customLink";
import { Container } from "../util/container";
import { Section } from "../util/section";
import { VideoModal } from "../videoModal";
import { aboutUsBlock } from "./aboutUs.schema";
import {
  australiaStates as states,
  type AustraliaState as State,
} from "./australiaStates";

dayjs.extend(utc);
dayjs.extend(timezone);

const DAY_KEYS = {
  Sunday: 0,
  Monday: 1,
  Tuesday: 2,
  Wednesday: 3,
  Thursday: 4,
  Friday: 5,
  Saturday: 6,
} as const;

const WORKING_TIME = {
  Open: 9,
  Close: 18,
} as const;

const offices = layoutData.homePageOfficeList;
const defaultOffice = offices.find((o) => o.addressLocality === "Sydney");

export const AboutUs = ({ data }) => {
  const [selectedOffice, setSelectedOffice] = useState(defaultOffice);
  const [officeBeingHovered, setOfficeBeingHovered] = useState({});
  const [stateBeingHovered, setStateBeingHovered] = useState<string>(
    defaultOffice?.addressRegion || ""
  );
  const [mapHoveredTrigger, setMapHoveredTrigger] = useState(false);
  const [mapClickedTrigger, setMapClickedTrigger] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <Section color={data.backgroundColor}>
      <Container
        className="w-full"
        data-tina-field={tinaField(data, aboutUsBlock.backgroundColor)}
      >
        <div className="grid grid-cols-3 gap-6">
          {isClient && (
            <div className="hidden md:block">
              <TV className="col-span-3 md:col-span-1" />
            </div>
          )}
          <div className="col-span-3 md:col-span-2">
            <div
              className={`grid grid-cols-1 gap-6 ${!data.hideMap ? "sm:grid-cols-2" : ""}`}
            >
              <ContactUs
                className=""
                offices={offices}
                selectedOffice={selectedOffice}
                setSelectedOffice={setSelectedOffice}
                officeBeingHovered={officeBeingHovered}
                setStateBeingHovered={setStateBeingHovered}
                setMapHoveredTrigger={setMapHoveredTrigger}
                mapHoveredTrigger={mapHoveredTrigger}
                setMapClickedTrigger={setMapClickedTrigger}
                mapClickedTrigger={mapClickedTrigger}
              />
              {isClient && (data.showMap ?? true) && (
                <Map
                  className="hidden sm:block"
                  offices={offices}
                  selectedOffice={selectedOffice}
                  setSelectedOffice={setSelectedOffice}
                  stateBeingHovered={stateBeingHovered}
                  setOfficeBeingHovered={setOfficeBeingHovered}
                  setStateBeingHovered={setStateBeingHovered}
                  setMapHoveredTrigger={setMapHoveredTrigger}
                  setMapClickedTrigger={setMapClickedTrigger}
                />
              )}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
};

const TV = memo(function TV({ className }: { className?: string }) {
  const [videoUrl, setVideoUrl] = useState<string | null>(null);

  useEffect(() => {
    // Set the video URL after hydration
    setVideoUrl(layoutData.aboutUs.video.url);
  }, []);

  if (!videoUrl) {
    return (
      <div className={className}>
        <h2 className="mt-0">tv.ssw.com</h2>
        <div className="aspect-video w-full animate-pulse bg-gray-200" />
      </div>
    );
  }

  return (
    <div className={className}>
      <h2 className="mt-0">tv.ssw.com</h2>
      <VideoModal url={videoUrl} />
    </div>
  );
});

const ContactUs = ({
  className,
  offices,
  selectedOffice,
  setSelectedOffice,
  officeBeingHovered,
  setStateBeingHovered,
  setMapHoveredTrigger,
  mapHoveredTrigger,
  setMapClickedTrigger,
  mapClickedTrigger,
}) => {
  return (
    <div className={className}>
      <h2 className="mt-0">Contact Us</h2>
      <ul className="flex flex-col">
        {offices.map((o, i) => (
          <AccordionItem
            key={i}
            office={o}
            selectedOffice={selectedOffice}
            setSelectedOffice={setSelectedOffice}
            officeBeingHovered={officeBeingHovered}
            setStateBeingHovered={setStateBeingHovered}
            setMapHoveredTrigger={setMapHoveredTrigger}
            mapHoveredTrigger={mapHoveredTrigger}
            setMapClickedTrigger={setMapClickedTrigger}
            mapClickedTrigger={mapClickedTrigger}
          >
            <OfficeInfo office={o} />
          </AccordionItem>
        ))}
      </ul>
    </div>
  );
};

const AccordionItem = ({
  office,
  selectedOffice,
  setSelectedOffice,
  officeBeingHovered,
  setStateBeingHovered,
  setMapHoveredTrigger,
  mapHoveredTrigger,
  setMapClickedTrigger,
  mapClickedTrigger,
  children,
}) => {
  const currentlySelected =
    (!mapClickedTrigger &&
      office.addressLocality === selectedOffice?.addressLocality) ||
    (mapClickedTrigger &&
      office.addressRegion === selectedOffice?.addressRegion);

  const handleSelectOffice = () => {
    setMapClickedTrigger(false);
    if (office.addressLocality === selectedOffice?.addressLocality) {
      setSelectedOffice(null);
    } else if (!currentlySelected) {
      setSelectedOffice(office);
    }
  };

  const onHover =
    (!mapHoveredTrigger && officeBeingHovered === office) ||
    (mapHoveredTrigger &&
      officeBeingHovered?.addressRegion === office?.addressRegion);

  return (
    <li>
      <div
        className={classNames(
          "group flex cursor-pointer items-center justify-between p-2 transition-all duration-500",
          currentlySelected
            ? "bg-sswRed"
            : onHover
              ? "bg-gray-600"
              : "bg-gray-400 hover:bg-gray-600"
        )}
        onMouseEnter={() => {
          setStateBeingHovered(office.addressRegion);
          setMapHoveredTrigger(false);
        }}
        onMouseLeave={() => {
          setStateBeingHovered(null);
          setMapHoveredTrigger(false);
        }}
        onClick={() => handleSelectOffice()}
      >
        <div className="group flex cursor-pointer pl-2">
          <div className="font-sans uppercase text-white">
            {office.addressLocality}
          </div>
        </div>
        <div className="flex items-center justify-center text-white">
          <BiChevronRightCircle
            className={classNames({ "rotate-90": currentlySelected })}
          />
        </div>
      </div>

      <div
        className={classNames(
          "mb-2 overflow-hidden bg-white transition-all duration-500",
          currentlySelected ? "max-h-52" : "max-h-0"
        )}
      >
        {children}
      </div>
    </li>
  );
};

const OfficeInfo = ({ office }) => {
  return (
    <div className="p-4 text-sm text-black">
      <p className="prose pb-2">
        <CustomLink href={office.url}>{office.name}</CustomLink>
      </p>
      <p itemProp="address" itemType="http://schema.org/PostalAddress">
        <span itemProp="streetAddress">{office.streetAddress}</span>
        <br />
        {office.suburb && <span>{office.suburb}, </span>}
        <span itemProp="addressLocality">{office.addressLocality}</span>,{" "}
        <span itemProp="addressRegion">{office.addressRegion}</span>{" "}
        <span itemProp="postalCode">{office.postalCode}</span>,{" "}
        <span itemProp="addressCountry">{office.addressCountry}</span>
      </p>
      <p className="py-2">Phone: {office.phone}</p>
      <p className="pb-2">
        Hours: {office.hours}
        <OpenStatus state={office.addressRegion} />
        <br />
        {office.days}
      </p>
    </div>
  );
};

type Status = "Open" | "Closed" | "";

type OpenStatusProps = {
  state?: State;
};

const OpenStatus = ({ state }: OpenStatusProps) => {
  const [status, setStatus] = useState<Status>("");
  const timeZone = states[state]?.timeZone;

  useEffect(() => {
    const now = dayjs.utc().tz(timeZone);

    const isWeekend =
      DAY_KEYS.Saturday === now.day() || DAY_KEYS.Sunday === now.day();
    const currentHour = now.hour();

    if (
      !isWeekend &&
      currentHour >= WORKING_TIME.Open &&
      currentHour <= WORKING_TIME.Close
    ) {
      setStatus("Open");
    } else {
      setStatus("Closed");
    }
  }, [timeZone]);

  return (
    <span
      className={classNames(
        { "bg-green-800": status === "Open", "bg-sswRed": status === "Closed" },
        "text-xxxs ml-2 p-1 font-bold uppercase text-white"
      )}
    >
      {status}
    </span>
  );
};

const Map = ({
  className,
  offices,
  selectedOffice,
  setSelectedOffice,
  stateBeingHovered,
  setOfficeBeingHovered,
  setStateBeingHovered,
  setMapHoveredTrigger,
  setMapClickedTrigger,
}) => {
  return (
    <div className={className}>
      <h2 className="mt-0">&nbsp;</h2>
      <svg viewBox="0 0 250 250">
        <defs>
          <filter x="-0.05" y="-0.05" width="1.1" height="1.1" id="notSelected">
            <feFlood floodColor="#414141" result="bg" />
            <feMerge>
              <feMergeNode in="bg" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter x="-0.05" y="-0.05" width="1.1" height="1.1" id="selected">
            <feFlood floodColor="#c43f3e" result="bg" />
            <feMerge>
              <feMergeNode in="bg" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {Object.keys(states).map((stateKey) => {
          const state = states[stateKey];
          const primaryOffice = offices.find(
            (o) => o.addressRegion === stateKey
          );

          return (
            <g
              key={stateKey}
              id={stateKey}
              className={classNames(
                state.label
                  ? stateBeingHovered === stateKey
                    ? "fill-[#666666]"
                    : "fill-[#959595]"
                  : "fill-[#afafaf]"
              )}
            >
              {state.path.map((path, index) => (
                <path
                  key={index}
                  d={path}
                  className={classNames("cursor-pointer", {
                    "stroke-white stroke-1": state.inland,
                  })}
                  onClick={() => {
                    setSelectedOffice(primaryOffice);
                    setMapClickedTrigger(true);
                  }}
                  onMouseOver={() => {
                    setOfficeBeingHovered(primaryOffice);
                    setStateBeingHovered(stateKey);
                    setMapHoveredTrigger(true);
                  }}
                  onMouseLeave={() => {
                    setOfficeBeingHovered(null);
                    setStateBeingHovered(null);
                  }}
                />
              ))}
              {state.label && (
                <>
                  <text
                    filter={
                      selectedOffice?.addressRegion === stateKey
                        ? "url(#selected)"
                        : "url(#notSelected)"
                    }
                    x={state.label.x}
                    y={state.label.y}
                    className={classNames("cursor-pointer fill-white text-xxs")}
                    onClick={() => setSelectedOffice(primaryOffice)}
                    onMouseOver={() => {
                      setOfficeBeingHovered(primaryOffice);
                      setStateBeingHovered(stateKey);
                    }}
                    onMouseLeave={() => {
                      setOfficeBeingHovered(null);
                      setStateBeingHovered(null);
                    }}
                  >
                    {stateKey}
                  </text>
                </>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};
