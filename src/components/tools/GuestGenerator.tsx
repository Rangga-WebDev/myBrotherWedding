/** @format */

"use client";

import { useMemo, useState } from "react";

import { weddingData } from "@/data/wedding";

import { createGuestLink, createWhatsAppUrl } from "@/lib/guestLink";

import type { Guest, GeneratedGuest } from "@/types/guest";

const DEFAULT_TEMPLATE = `Assalamu'alaikum Wr. Wb.

Kepada Yth.
{guest}

Dengan penuh rasa syukur, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan memberikan doa restu pada pernikahan kami:

{groom} & {bride}

{date}

Untuk informasi lengkap mengenai acara, silakan membuka undangan digital melalui tautan berikut:

{link}

Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir.

Terima kasih.

Wassalamu'alaikum Wr. Wb.`;

type GuestGeneratorProps = {
  initialBaseUrl: string;
};

function parseGuests(value: string): Guest[] {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      /*
       * Format:
       *
       * Nama
       *
       * atau
       *
       * Nama | 628123456789
       */

      const [name, phone] = line.split("|");

      return {
        name: name.trim(),
        phone: phone?.trim() || undefined,
      };
    })
    .filter((guest) => guest.name.length > 0);
}

function generateMessage(
  template: string,
  values: {
    guest: string;
    groom: string;
    bride: string;
    date: string;
    link: string;
  },
) {
  return template
    .replaceAll("{guest}", values.guest)
    .replaceAll("{groom}", values.groom)
    .replaceAll("{bride}", values.bride)
    .replaceAll("{date}", values.date)
    .replaceAll("{link}", values.link);
}

export default function GuestGenerator({
  initialBaseUrl,
}: GuestGeneratorProps) {
  const { groom, bride } = weddingData.couple;

  const { displayDate } = weddingData.meta;

  const [baseUrl, setBaseUrl] = useState(initialBaseUrl);

  const [guestInput, setGuestInput] = useState("");

  const [template, setTemplate] = useState(DEFAULT_TEMPLATE);

  const [copied, setCopied] = useState<string | null>(null);

  /*
   * Production:
   * https://ari-nadia.vercel.app
   *
   * Local:
   * http://localhost:3000
   */
  // useEffect(() => {
  //   setBaseUrl(window.location.origin);
  // }, []);

  const generatedGuests = useMemo<GeneratedGuest[]>(() => {
    const guests = parseGuests(guestInput);

    return guests.map((guest) => {
      const invitationUrl = createGuestLink(baseUrl, guest.name);

      const message = generateMessage(template, {
        guest: guest.name,
        groom: groom.firstName,
        bride: bride.firstName,
        date: displayDate,
        link: invitationUrl,
      });

      return {
        ...guest,
        invitationUrl,
        message,

        whatsappUrl: createWhatsAppUrl(message, guest.phone),
      };
    });
  }, [
    guestInput,
    baseUrl,
    template,
    groom.firstName,
    bride.firstName,
    displayDate,
  ]);

  const copyText = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);

      setCopied(id);

      window.setTimeout(() => {
        setCopied(null);
      }, 1500);
    } catch {
      setCopied(null);
    }
  };

  const copyAllLinks = async () => {
    if (!generatedGuests.length) {
      return;
    }

    const output = generatedGuests
      .map((guest) => `${guest.name}\n${guest.invitationUrl}`)
      .join("\n\n");

    await copyText(output, "all-links");
  };

  const downloadCsv = () => {
    if (!generatedGuests.length) {
      return;
    }

    const rows = [
      ["Nama", "Nomor WhatsApp", "Link Undangan"],

      ...generatedGuests.map((guest) => [
        guest.name,
        guest.phone ?? "",
        guest.invitationUrl,
      ]),
    ];

    const escapeCsv = (value: string) => `"${value.replaceAll(`"`, `""`)}"`;

    const csv = rows.map((row) => row.map(escapeCsv).join(",")).join("\n");

    /*
     * BOM supaya Excel lebih aman
     * membaca karakter UTF-8.
     */
    const blob = new Blob(["\uFEFF", csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const anchor = document.createElement("a");

    anchor.href = url;

    anchor.download = "wedding-guests.csv";

    anchor.click();

    URL.revokeObjectURL(url);
  };

  return (
    <main
      className="
        min-h-screen
        bg-[#120F0E]
        px-5
        py-12
        text-[#F8F3EA]

        md:px-10
        md:py-16

        lg:px-16
      "
    >
      <div
        className="
          mx-auto
          w-full
          max-w-[1500px]
        "
      >
        {/* =====================================
            HEADER
        ====================================== */}

        <header
          className="
            border-b
            border-[#B9985A]/25

            pb-10
          "
        >
          <p
            className="
              text-[8px]
              uppercase
              tracking-[0.5em]
              text-[#B9985A]
            "
          >
            Wedding Distribution System
          </p>

          <h1
            className="
              font-display

              mt-5

              text-[clamp(4rem,12vw,9rem)]
              font-light
              leading-[0.78]
              tracking-[-0.06em]
            "
          >
            Guest
            <span
              className="
                ml-[0.12em]
                italic
                text-[#B9985A]
              "
            >
              Links
            </span>
          </h1>

          <div
            className="
              mt-8
              flex
              max-w-2xl
              items-start
              gap-4
            "
          >
            <span
              className="
                mt-2
                h-px
                w-10
                shrink-0
                bg-[#B9985A]
              "
            />

            <p
              className="
                text-xs
                leading-[1.8]
                text-[#968A7F]
              "
            >
              Generate personalized invitation links and WhatsApp messages
              without storing your guest list inside the website.
            </p>
          </div>
        </header>

        {/* =====================================
            SETTINGS
        ====================================== */}

        <section
          className="
            grid
            gap-10
            py-12

            lg:grid-cols-2
            lg:gap-16
          "
        >
          {/* Guest Input */}

          <div>
            <label
              htmlFor="guest-input"
              className="
                text-[8px]
                uppercase
                tracking-[0.45em]
                text-[#B9985A]
              "
            >
              Guest List
            </label>

            <p
              className="
                mt-3
                text-xs
                leading-relaxed
                text-[#968A7F]
              "
            >
              Satu tamu per baris. Nomor WhatsApp bersifat opsional.
            </p>

            <textarea
              id="guest-input"
              value={guestInput}
              onChange={(event) => setGuestInput(event.target.value)}
              placeholder={`Pak Andi & Keluarga
Ibu Nurhayati
Muhammad Fikri | 628123456789`}
              className="
                mt-6
                min-h-[320px]
                w-full
                resize-y

                border
                border-[#B9985A]/20

                bg-[#1C1816]

                p-5

                text-sm
                leading-[1.8]
                text-[#F8F3EA]

                outline-none

                transition-colors
                duration-300

                placeholder:text-[#968A7F]/45

                focus:border-[#B9985A]/60
              "
            />
          </div>

          {/* Settings */}

          <div>
            <label
              htmlFor="base-url"
              className="
                text-[8px]
                uppercase
                tracking-[0.45em]
                text-[#B9985A]
              "
            >
              Wedding URL
            </label>

            <input
              id="base-url"
              type="url"
              value={baseUrl}
              onChange={(event) => setBaseUrl(event.target.value)}
              className="
                mt-5
                w-full

                border-b
                border-[#B9985A]/30

                bg-transparent

                pb-4

                font-display
                text-xl
                font-light

                outline-none

                transition-colors

                focus:border-[#B9985A]
              "
            />

            <div
              className="
                mt-10

                flex
                items-center
                justify-between

                border-y
                border-[#F8F3EA]/10

                py-5
              "
            >
              <span
                className="
                  text-[8px]
                  uppercase
                  tracking-[0.4em]
                  text-[#968A7F]
                "
              >
                Generated Guests
              </span>

              <span
                className="
                  font-display
                  text-4xl
                  font-light
                  text-[#B9985A]
                "
              >
                {generatedGuests.length.toString().padStart(2, "0")}
              </span>
            </div>

            <div
              className="
                mt-8
                flex
                flex-wrap
                gap-4
              "
            >
              <button
                type="button"
                onClick={copyAllLinks}
                disabled={!generatedGuests.length}
                className="
                  border
                  border-[#B9985A]/40

                  px-5
                  py-3

                  text-[8px]
                  uppercase
                  tracking-[0.35em]

                  transition-all

                  hover:bg-[#B9985A]
                  hover:text-[#120F0E]

                  disabled:cursor-not-allowed
                  disabled:opacity-30
                "
              >
                {copied === "all-links" ? "Copied" : "Copy All Links"}
              </button>

              <button
                type="button"
                onClick={downloadCsv}
                disabled={!generatedGuests.length}
                className="
                  border-b
                  border-[#B9985A]/50

                  px-1
                  py-3

                  text-[8px]
                  uppercase
                  tracking-[0.35em]
                  text-[#B9985A]

                  disabled:cursor-not-allowed
                  disabled:opacity-30
                "
              >
                Export CSV
              </button>
            </div>
          </div>
        </section>

        {/* =====================================
            MESSAGE TEMPLATE
        ====================================== */}

        <section
          className="
            border-t
            border-[#F8F3EA]/10

            py-12
          "
        >
          <div
            className="
              grid
              gap-8

              lg:grid-cols-12
            "
          >
            <div
              className="
                lg:col-span-3
              "
            >
              <p
                className="
                  text-[8px]
                  uppercase
                  tracking-[0.45em]
                  text-[#B9985A]
                "
              >
                Message Template
              </p>

              <p
                className="
                  mt-4
                  text-xs
                  leading-[1.8]
                  text-[#968A7F]
                "
              >
                Placeholder tersedia:
              </p>

              <div
                className="
                  mt-4
                  space-y-2

                  font-mono
                  text-[10px]
                  text-[#C6A6A2]
                "
              >
                <p>{"{guest}"}</p>
                <p>{"{groom}"}</p>
                <p>{"{bride}"}</p>
                <p>{"{date}"}</p>
                <p>{"{link}"}</p>
              </div>
            </div>

            <textarea
              value={template}
              onChange={(event) => setTemplate(event.target.value)}
              className="
                min-h-[420px]
                w-full
                resize-y

                border
                border-[#F8F3EA]/10

                bg-[#1C1816]

                p-6

                text-sm
                leading-[1.9]
                text-[#F8F3EA]

                outline-none

                focus:border-[#B9985A]/50

                lg:col-span-9
              "
            />
          </div>
        </section>

        {/* =====================================
            GENERATED RESULTS
        ====================================== */}

        <section
          className="
            border-t
            border-[#B9985A]/25

            pt-12
          "
        >
          <div
            className="
              flex
              items-end
              justify-between

              pb-8
            "
          >
            <div>
              <p
                className="
                  text-[8px]
                  uppercase
                  tracking-[0.45em]
                  text-[#B9985A]
                "
              >
                Distribution
              </p>

              <h2
                className="
                  font-display

                  mt-3

                  text-5xl
                  font-light

                  md:text-7xl
                "
              >
                Guest List
              </h2>
            </div>

            <p
              className="
                hidden

                text-[8px]
                uppercase
                tracking-[0.4em]
                text-[#968A7F]

                md:block
              "
            >
              {generatedGuests.length} invitations
            </p>
          </div>

          {generatedGuests.length === 0 ? (
            <div
              className="
                border-y
                border-[#F8F3EA]/10

                py-24
                text-center
              "
            >
              <p
                className="
                  font-display
                  text-3xl
                  font-light
                  italic
                  text-[#968A7F]
                "
              >
                Guest invitations will appear here.
              </p>
            </div>
          ) : (
            <div>
              {generatedGuests.map((guest, index) => (
                <article
                  key={`${guest.name}-${index}`}
                  className="
                      grid
                      gap-6

                      border-t
                      border-[#F8F3EA]/10

                      py-8

                      lg:grid-cols-12
                      lg:items-center
                    "
                >
                  {/* Number */}

                  <div
                    className="
                        lg:col-span-1
                      "
                  >
                    <span
                      className="
                          text-[8px]
                          tracking-[0.35em]
                          text-[#968A7F]
                        "
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Guest */}

                  <div
                    className="
                        lg:col-span-3
                      "
                  >
                    <p
                      className="
                          font-display

                          text-3xl
                          font-light
                        "
                    >
                      {guest.name}
                    </p>

                    {guest.phone && (
                      <p
                        className="
                            mt-1
                            text-[9px]
                            tracking-[0.2em]
                            text-[#968A7F]
                          "
                      >
                        {guest.phone}
                      </p>
                    )}
                  </div>

                  {/* URL */}

                  <div
                    className="
                        min-w-0

                        lg:col-span-5
                      "
                  >
                    <p
                      className="
                          truncate

                          text-[10px]
                          text-[#968A7F]
                        "
                    >
                      {guest.invitationUrl}
                    </p>
                  </div>

                  {/* Actions */}

                  <div
                    className="
                        flex
                        flex-wrap
                        gap-3

                        lg:col-span-3
                        lg:justify-end
                      "
                  >
                    <button
                      type="button"
                      onClick={() =>
                        copyText(guest.invitationUrl, `link-${index}`)
                      }
                      className="
                          border-b
                          border-[#B9985A]/50

                          py-2

                          text-[8px]
                          uppercase
                          tracking-[0.3em]
                          text-[#B9985A]
                        "
                    >
                      {copied === `link-${index}` ? "Copied" : "Copy Link"}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        copyText(guest.message, `message-${index}`)
                      }
                      className="
                          border-b
                          border-[#F8F3EA]/25

                          py-2

                          text-[8px]
                          uppercase
                          tracking-[0.3em]
                        "
                    >
                      {copied === `message-${index}`
                        ? "Copied"
                        : "Copy Message"}
                    </button>

                    <a
                      href={guest.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                          border
                          border-[#B9985A]/40

                          px-4
                          py-2

                          text-[8px]
                          uppercase
                          tracking-[0.3em]

                          transition-all

                          hover:bg-[#B9985A]
                          hover:text-[#120F0E]
                        "
                    >
                      WhatsApp ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Footer */}

        <footer
          className="
            mt-16

            border-t
            border-[#F8F3EA]/10

            py-7

            text-[7px]
            uppercase
            tracking-[0.4em]
            text-[#968A7F]
          "
        >
          Wedding Distribution Tool
        </footer>
      </div>
    </main>
  );
}
