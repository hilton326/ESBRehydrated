import React from 'react';
import Image from '../../common/Image.jsx';
import thinkton from '../../../assets/legothinkton.png'; // image placeholder

import {useWindowWidth} from '../../../hooks/useWindowSize.js';

const MemberInfo = React.memo(function MemberInfo({id, name, pictureData, walkingGary, currentUserID}) {
    // Get profile picture
    const profilePicture = pictureData ?? thinkton;
    
    // The current user's name displays in a different color from the other names
    const nameColor = (id === currentUserID) ? "member-info-self" : "member-info";

    // Calculate the size of the profile picture display based on the width of the screen
    const pageWidth = useWindowWidth();
    function calculateImageSize() {
        if (pageWidth < 700) return 0; // on small screens, don't display it at all
        if (pageWidth < 800) return 20;
        if (pageWidth < 900) return 30;
        return 40;
    }

    // Check if the user is "Walking Gary"; if so, display the text here
    function checkWalkingGary() {
        if (walkingGary) {
            return <p id="walking-gary-text"> Walking Gary </p>;
        } else {
            return null;
        }
    }

    return (
        <div className="member-info">
            <Image size={calculateImageSize()} image={profilePicture} alt={"pfp"} margin={10} />
            <div className="member-name-container">
                <p className={nameColor}> {name} </p>
                {checkWalkingGary()}
            </div>
        </div>
    );
});

export default MemberInfo;