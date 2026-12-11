
import React, { useState, useEffect } from "react";
import axios from "axios";

const Location = ({ setCustomerLocation }) => {

    const [ip, setIp] = useState(null);
    const [geoData, setGeoData] = useState(null);

    // Fetch the IP address dynamically
    const fetchIpAddress = async () => {
        try {
            const response = await axios.get("https://api.ipify.org?format=json");
            setIp(response.data.ip);
        } catch (error) {
            console.error("Error fetching IP address:", error.message);
        }
    };

    // Fetch geolocation data based on the IP
    const getGeoLocationData = async () => {
        if (!ip) return;

        try {
            const response = await axios.get(
                `https://geo.ipify.org/api/v2/country?apiKey=at_xKuJ423yvADtpOwU8a2lCSEIWP87N&ipAddress=${ip}`
            );

            setGeoData(response.data);

            setCustomerLocation({
                ip: ip,
                country: response.data.location.country,
                region: response.data.location.region
            });

            console.log("GeoLocation Data:", response.data);

        } catch (error) {
            console.error("Error fetching geolocation data:", error.message);
        }
    };

    // Fetch the IP address when the component is loaded
    useEffect(() => {
        fetchIpAddress();
    }, []);

    // Fetch geolocation data when the IP is updated
    useEffect(() => {
        if (ip) {
            getGeoLocationData();
        }
    }, [ip]);

    return (
        <div className="location">
            <br />
            <br />

            {ip ? <p>IP Address: {ip}</p> : <p>Loading IP address...</p>}

            {geoData ? (
                <div>
                    Country: {geoData.location.country}
                    <br />
                    Region: {geoData.location.region}
                </div>
            ) : (
                <p>Loading Geolocation Data...</p>
            )}
        </div>
    );
};

export default Location;