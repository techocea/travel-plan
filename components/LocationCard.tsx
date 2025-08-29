import { useState } from "react";
import { Heart, Star, MapPin, Clock, DollarSign } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Location } from "@/app/data/index";
import Image from "next/image";

interface LocationCardProps {
    location: Location;
    onLocationClick: (location: Location) => void;
}

const LocationCard = ({ location, onLocationClick }: LocationCardProps) => {
    const [imageLoaded, setImageLoaded] = useState(false);

    const getCategoryColor = (category: string) => {
        switch (category) {
            case "landmarks":
                return "bg-primary/10 text-primary border-primary/20";
            case "restaurants":
                return "bg-accent/10 text-accent border-accent/20";
            case "nightlife":
                return "bg-ocean/10 text-ocean border-ocean/20";
            case "shopping":
                return "bg-gold/10 text-gold border-gold/20";
            default:
                return "bg-muted/10 text-muted-foreground border-muted/20";
        }
    };

    return (
        <Card className="group cursor-pointer overflow-hidden shadow-card hover:shadow-elegant transition-all duration-300 hover:scale-[1.02] bg-card py-0">
            <div className="relative">
                {/* Image */}
                <div className="aspect-[4/3] overflow-hidden">
                    <Image
                        src={location.image}
                        alt={location.name}
                        width={400}
                        height={300}
                        className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-110 ${imageLoaded ? "opacity-100" : "opacity-0"
                            }`}
                        onLoad={() => setImageLoaded(true)}
                        onClick={() => onLocationClick(location)}
                    />
                    {!imageLoaded && (
                        <div className="absolute inset-0 bg-muted animate-pulse" />
                    )}
                </div>

                {/* Category Badge */}
                <Badge
                    className={`absolute top-3 left-3 ${getCategoryColor(
                        location.category
                    )}`}
                >
                    {location.category.charAt(0).toUpperCase() +
                        location.category.slice(1)}
                </Badge>

                {/* Wishlist Button */}
                <Button
                    variant="ghost"
                    size="sm"
                    className="absolute top-3 right-3 h-8 w-8 p-0 bg-background/80 backdrop-blur-sm hover:bg-background/90"
                    onClick={(e) => {
                        e.stopPropagation();
                        // onWishlistToggle(location.id);
                    }}
                >
                    {/* <Heart
            className={`w-4 h-4 transition-colors ${
              isWishlisted
                ? "fill-accent text-accent"
                : "text-muted-foreground hover:text-accent"
            }`}
          /> */}
                </Button>
            </div>

            <CardContent className="p-4" onClick={() => onLocationClick(location)}>
                {/* Title and Rating */}
                <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-lg line-clamp-1 group-hover:text-primary transition-colors">
                        {location.name}
                    </h3>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground ml-2">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{location.rating}</span>
                        <span>({location.reviewCount.toLocaleString()})</span>
                    </div>
                </div>

                {/* Description */}
                <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                    {location.shortDescription}
                </p>

                {/* Location and Details */}
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span className="line-clamp-1">
                            {location.address.split(",")[0]}
                        </span>
                    </div>

                    <div className="flex items-center gap-2">
                        {location.priceRange && (
                            <div className="flex items-center gap-1">
                                <DollarSign className="w-4 h-4" />
                                <span className="font-medium">{location.priceRange}</span>
                            </div>
                        )}
                        {location.openingHours && (
                            <div className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                <span>Open</span>
                            </div>
                        )}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

export default LocationCard;
