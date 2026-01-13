interface TimelineItem {
  text: string;
}

const timelineItems: TimelineItem[] = [
  { text: "Connect Your Wallet" },
  { text: "Mint USST using onchain RWA" },
  { text: "Earn Yield with YLD" },
];

const Timeline = () => {
  return (
    <div className="relative pl-6">
      {/* Vertical line */}
      <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-primary/60" />
      
      <div className="space-y-6">
        {timelineItems.map((item, index) => (
          <div key={index} className="flex items-center gap-4">
            {/* Circle indicator */}
            <div className="relative -ml-6">
              <div className="w-4 h-4 rounded-full border-2 border-primary bg-background flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              </div>
            </div>
            
            {/* Text */}
            <span className="text-muted-foreground text-sm md:text-base">
              {item.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;
