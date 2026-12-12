"use client";

import { Image as ImageIcon } from "lucide-react";
import InlineEditableText from "@/components/cms/InlineEditableText";
import InlineButtonEditor from "@/components/cms/InlineButtonEditor";

export default function ImageTextSection({
  data = {},
  isEditable = false,
  onUpdateField = null,
  onOpenMediaPicker = null,
}) {
  const {
    eyebrow = "OUR VISION",
    heading = "TRANSFORMING THE TOMORROW OF BOATING",
    description = "At ASMARATY, our vision is to set a new standard in yachting, driven by a passion to fulfill boaters' future desires. Our continuing dedication to naval innovation ensures that each vessel is crafted to transform your experience on the water.",
    description2 = "",
    quote = "",
    imageUrl = "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=2000&q=80",
    imageAlt = "Shipyard craftsmanship",
    secondaryImageUrl = "",
    secondaryImageAlt = "ASMARATY Yacht Craftsmanship",
    secondaryCaption = "",
    buttonText = "OUR CONCEPT",
    buttonUrl = "/about",
    layoutStyle = "video",
    backgroundStyle = "white"
  } = data;

  const isImageRight = layoutStyle !== "image-left";
  const isLight = backgroundStyle === "white" || backgroundStyle === "light";
  const isWhite = isLight;
  const isVideo = layoutStyle === "video";
  const isSplitTextOnly = layoutStyle === "split_text_only";
  const isSharedPassion = data.id === "home-vision" || (typeof heading === "string" && heading.toUpperCase().includes("SHARED PASSION"));

  const bgClass = backgroundStyle === "light"
    ? "bg-[#FAF8F5] text-[#0A121E] border-b border-[#E8E2D5]"
    : isLight
    ? "bg-white text-[#0E2047] border-b border-[#0E2047]/10"
    : "bg-[#08101C] text-[#E8EEF5] border-t border-b border-white/10";

  return (
    <section className={`py-20 sm:py-28 relative overflow-hidden ${bgClass}`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        {/* Layout Style: Split Text Only (e.g. Our Expanding Model Range) */}
        {isSplitTextOnly ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-3">
              <div className="text-xs sm:text-sm font-sans font-medium uppercase tracking-[0.24em] text-[#C6A155]">
                <InlineEditableText
                  as="span"
                  value={eyebrow}
                  isEditable={isEditable}
                  onChange={(val) => onUpdateField && onUpdateField("eyebrow", val)}
                  placeholder="MODELS..."
                />
              </div>
              <h2 className={`font-sans text-3xl sm:text-4xl lg:text-5xl font-light uppercase leading-[1.1] tracking-[0.04em] ${isWhite ? "text-[#0E2047]" : "text-white"}`}>
                <InlineEditableText
                  as="span"
                  value={heading}
                  isEditable={isEditable}
                  onChange={(val) => onUpdateField && onUpdateField("heading", val)}
                  placeholder="Enter title..."
                  multiline={true}
                />
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-6 lg:pl-6">
              <p className={`text-base sm:text-lg leading-relaxed font-normal saxdor-desc-justified ${isWhite ? "text-[#0E2047]/80" : "text-white/80"}`} style={{ textAlign: "justify", textJustify: "inter-word" }}>
                <InlineEditableText
                  as="span"
                  value={description}
                  isEditable={isEditable}
                  onChange={(val) => onUpdateField && onUpdateField("description", val)}
                  placeholder="Enter description..."
                  multiline={true}
                />
              </p>
              {buttonText && (
                <div className="pt-2">
                  <InlineButtonEditor
                    config={{
                      label: buttonText,
                      url: buttonUrl,
                      type: data.buttonType,
                      target: data.buttonTarget,
                      visible: data.buttonVisible !== false,
                      style: data.buttonStyle || (isWhite ? "outline-gold" : "solid-gold")
                    }}
                    text={buttonText}
                    url={buttonUrl}
                    isEditable={isEditable}
                    onSave={(newText, newUrl, updatedConfig) => {
                      if (onUpdateField) {
                        onUpdateField("buttonText", newText);
                        onUpdateField("buttonUrl", newUrl);
                        if (updatedConfig) {
                          onUpdateField("buttonType", updatedConfig.type);
                          onUpdateField("buttonTarget", updatedConfig.target);
                          onUpdateField("buttonVisible", updatedConfig.visible);
                          onUpdateField("buttonStyle", updatedConfig.style);
                        }
                      }
                    }}
                    className={isWhite ? "saxdor-btn-navy-outline !h-[52px] !px-8" : "saxdor-btn-solid !h-[52px] !px-8"}
                  />
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Text Column */}
            <div className={`lg:col-span-6 space-y-6 ${isImageRight ? "lg:order-1" : "lg:order-2"}`}>
              <div className="text-xs sm:text-sm font-sans font-medium uppercase tracking-[0.24em] text-[#C6A155]">
                <InlineEditableText
                  as="span"
                  value={eyebrow}
                  isEditable={isEditable}
                  onChange={(val) => onUpdateField && onUpdateField("eyebrow", val)}
                  placeholder="OUR VISION..."
                />
              </div>

              <h2 className={`font-sans text-3xl sm:text-4xl lg:text-5xl font-light leading-[1.1] tracking-[0.04em] uppercase ${isWhite ? "text-[#0E2047]" : "text-white"}`}>
                <InlineEditableText
                  as="span"
                  value={heading}
                  isEditable={isEditable}
                  onChange={(val) => onUpdateField && onUpdateField("heading", val)}
                  placeholder="Enter section title..."
                  multiline={true}
                />
              </h2>

              <p className={`text-sm sm:text-base md:text-lg leading-relaxed font-normal saxdor-desc-justified ${isWhite ? "text-[#0E2047]/80" : "text-white/80"}`} style={{ textAlign: "justify", textJustify: "inter-word" }}>
                <InlineEditableText
                  as="span"
                  value={description}
                  isEditable={isEditable}
                  onChange={(val) => onUpdateField && onUpdateField("description", val)}
                  placeholder="Enter description..."
                  multiline={true}
                />
              </p>

              {(description2 || isEditable) && (
                <p className={`text-sm sm:text-base md:text-lg leading-relaxed font-normal saxdor-desc-justified ${isWhite ? "text-[#0E2047]/80" : "text-white/80"}`} style={{ textAlign: "justify", textJustify: "inter-word" }}>
                  <InlineEditableText
                    as="span"
                    value={description2}
                    isEditable={isEditable}
                    onChange={(val) => onUpdateField && onUpdateField("description2", val)}
                    placeholder="Enter second paragraph..."
                    multiline={true}
                  />
                </p>
              )}

              {quote && (
                <blockquote className="border-l-2 border-[#C6A155] pl-5 py-1 italic text-sm sm:text-base font-light text-[#C6A155]">
                  <InlineEditableText
                    as="span"
                    value={quote}
                    isEditable={isEditable}
                    onChange={(val) => onUpdateField && onUpdateField("quote", val)}
                    placeholder="Enter quote..."
                    multiline={true}
                  />
                </blockquote>
              )}

              {buttonText && (
                <div className="pt-2">
                  <InlineButtonEditor
                    config={{
                      label: buttonText,
                      url: buttonUrl,
                      type: data.buttonType,
                      target: data.buttonTarget,
                      visible: data.buttonVisible !== false,
                      style: data.buttonStyle || (isWhite ? "outline-gold" : "solid-gold")
                    }}
                    text={buttonText}
                    url={buttonUrl}
                    isEditable={isEditable}
                    onSave={(newText, newUrl, updatedConfig) => {
                      if (onUpdateField) {
                        onUpdateField("buttonText", newText);
                        onUpdateField("buttonUrl", newUrl);
                        if (updatedConfig) {
                          onUpdateField("buttonType", updatedConfig.type);
                          onUpdateField("buttonTarget", updatedConfig.target);
                          onUpdateField("buttonVisible", updatedConfig.visible);
                          onUpdateField("buttonStyle", updatedConfig.style);
                        }
                      }
                    }}
                    className={isWhite ? "saxdor-btn-navy-outline !h-[52px] !px-8" : "saxdor-btn-solid !h-[52px] !px-8"}
                  />
                </div>
              )}
            </div>

            {/* Media / Video Showcase Column */}
            <div className={`lg:col-span-6 relative ${isImageRight ? "lg:order-2" : "lg:order-1"}`}>
              {isVideo ? (
                <div className="space-y-4 sm:space-y-5">
                  {/* Primary Editorial Card */}
                  <div className={`relative aspect-[16/10] w-full overflow-hidden ${isSharedPassion ? "" : "border border-[#0E2047]/15"} group shadow-2xl bg-[#08101C]`}>
                    <img
                      src={imageUrl}
                      alt={imageAlt || heading}
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#08101C]/40 via-transparent to-transparent pointer-events-none" />

                    {/* Edit Photo Trigger in CMS Mode */}
                    {isEditable && onOpenMediaPicker && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenMediaPicker("imageUrl", imageUrl);
                        }}
                        className="absolute top-4 right-4 z-30 px-3 py-1.5 bg-[#08101C]/90 backdrop-blur-md text-[#C6A155] border border-[#C6A155]/60 hover:bg-[#C6A155] hover:text-[#08101C] text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 shadow-xl transition-all"
                      >
                        <ImageIcon className="w-3.5 h-3.5" />
                        <span>Change Poster</span>
                      </button>
                    )}
                  </div>

                  {/* Secondary Editorial Card */}
                  {secondaryImageUrl && (
                    <div className={`relative aspect-[16/10] w-full overflow-hidden ${isSharedPassion ? "" : "border border-[#0E2047]/15"} group shadow-2xl bg-[#08101C]`}>
                      <img
                        src={secondaryImageUrl}
                        alt={secondaryImageAlt || heading}
                        className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#08101C]/75 via-[#08101C]/10 to-transparent pointer-events-none" />
                      {secondaryCaption && (
                        <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex items-center gap-2.5 z-20">
                          <span className="w-5 h-[1px] bg-[#C6A155] shrink-0" />
                          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#FAF8F5] font-medium drop-shadow">
                            <InlineEditableText
                              as="span"
                              value={secondaryCaption}
                              isEditable={isEditable}
                              onChange={(val) => onUpdateField && onUpdateField("secondaryCaption", val)}
                              placeholder="Caption..."
                            />
                          </span>
                        </div>
                      )}
                      {isEditable && onOpenMediaPicker && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenMediaPicker("secondaryImageUrl", secondaryImageUrl);
                          }}
                          className="absolute top-3 right-3 z-30 px-2.5 py-1 bg-[#08101C]/90 backdrop-blur-md text-[#C6A155] border border-[#C6A155]/60 hover:bg-[#C6A155] hover:text-[#080B10] text-[11px] font-semibold uppercase tracking-wider flex items-center gap-1.5 shadow-xl transition-all"
                        >
                          <ImageIcon className="w-3 h-3" />
                          <span>Change 2nd</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <div className={`relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden ${isSharedPassion ? "" : "border border-[#0E2047]/10"} group shadow-xl bg-gray-100 rounded-sm`}>
                  <img
                    src={imageUrl}
                    alt={imageAlt || heading}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  {/* Floating Heritage Badge */}
                  {data.badgeText && (
                    <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 bg-[#0B1523]/85 backdrop-blur-md border border-[#C6A155]/30 px-4 py-2 rounded-full flex items-center gap-2.5 shadow-lg z-20">
                      <span className="w-2 h-2 rounded-full bg-[#C6A155] animate-pulse" />
                      <span className="text-[10px] sm:text-[11px] uppercase tracking-widest text-[#FAF8F5] font-semibold">
                        <InlineEditableText
                          as="span"
                          value={data.badgeText}
                          isEditable={isEditable}
                          onChange={(val) => onUpdateField && onUpdateField("badgeText", val)}
                          placeholder="Badge Text..."
                        />
                      </span>
                    </div>
                  )}
                  {isEditable && onOpenMediaPicker && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenMediaPicker("imageUrl", imageUrl);
                      }}
                      className="absolute top-4 right-4 z-30 px-3 py-1.5 bg-[#08101C]/90 backdrop-blur-md text-[#C6A155] border border-[#C6A155]/60 hover:bg-[#C6A155] hover:text-[#08101C] text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 shadow-xl transition-all"
                    >
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>Replace Photo</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
