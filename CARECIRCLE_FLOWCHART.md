# CareCircle Application Flow Chart

```mermaid
flowchart TD
    START([App starts]) --> PROVIDER[CareCircleProvider initializes demo state]
    PROVIDER --> STORAGE[(LocalStorage)]
    STORAGE -->|Role, text size, contrast, requests, volunteers, messages| PROVIDER
    PROVIDER --> APP[CareCircle app shell]

    APP --> HEADER[Header and accessibility controls]
    HEADER --> LANDING[Landing page]

    LANDING -->|Request Help| SENIOR_ROLE[Set role: Senior / Family]
    LANDING -->|Become a Volunteer| VOLUNTEER_ROLE[Set role: Volunteer]
    LANDING -->|Switch role| ROLE_NAV{Choose role}
    ROLE_NAV -->|Senior / Family| SENIOR_ROLE
    ROLE_NAV -->|Volunteer| VOLUNTEER_ROLE

    SENIOR_ROLE --> SENIOR_DASH[Senior dashboard]
    SENIOR_DASH -->|New or repeated request| WIZARD[4-step help-request wizard]
    SENIOR_DASH -->|Urgent help| SOS[Urgent Help dialog]
    SENIOR_DASH -->|Message accepted volunteer| CHAT_S[Chat drawer]

    WIZARD --> STEP1[1. Choose service category and title]
    STEP1 --> STEP2[2. Choose date, time window, and urgency]
    STEP2 --> STEP3[3. Enter neighborhood, notes, and family contact]
    STEP3 --> STEP4[4. Review request]
    STEP4 --> VALIDATE{Category and required details valid?}
    VALIDATE -->|No| WIZARD
    VALIDATE -->|Yes| CREATE[Create request with Open status]
    CREATE --> SAVE_REQ[(Save requests to LocalStorage)]
    SAVE_REQ --> POSTED[Request posted confirmation]
    POSTED --> SENIOR_DASH

    VOLUNTEER_ROLE --> VOL_DASH[Volunteer dashboard]
    VOL_DASH --> BROWSE[Browse Open requests]
    VOL_DASH --> COMMITMENTS[View accepted commitments]
    VOL_DASH --> PROFILE[Edit radius, bio, and services]

    BROWSE --> FILTER[Filter by category, distance, and date]
    FILTER --> OPEN_LIST[Show matching Open requests]
    OPEN_LIST -->|Select request| REQUEST_DETAIL[View request details]
    REQUEST_DETAIL -->|Accept| ACCEPT[Set Accepted and assign current volunteer]
    ACCEPT --> SAVE_ACCEPT[(Save accepted request)]
    SAVE_ACCEPT --> COMMITMENTS

    COMMITMENTS --> STATUS{Request status}
    STATUS -->|Accepted| ON_WAY[Volunteer taps Check In: On the Way]
    ON_WAY --> SAVE_WAY[Set On the Way and checked-in time]
    SAVE_WAY --> CHAT_V[Chat with senior]
    CHAT_V --> COMPLETE

    STATUS -->|On the Way| COMPLETE[Volunteer taps Check Out: Mark Completed]
    COMPLETE --> SAVE_DONE[Set Completed and checked-out time]
    SAVE_DONE --> SENIOR_HISTORY[Senior sees request in Past Completed Visits]

    PROFILE --> SAVE_PROFILE[Update volunteer profile]
    SAVE_PROFILE --> SAVE_VOL[(Save volunteer data)]

    CHAT_S <-->|Send or receive messages| CHAT_V
    CHAT_S --> CHAT_SAVE[(Save messages to LocalStorage)]
    CHAT_V --> CHAT_SAVE

    SOS --> CALL911[Call 911]
    SOS --> ALERT_FAMILY[Send simulated alert to family contact]
    SOS --> SUPPORT_LINE[Call CareCircle support line]

    CHAT_SAVE --> SENIOR_DASH
    SAVE_VOL --> VOL_DASH
    SENIOR_HISTORY --> SENIOR_DASH

    APP --> ACCESSIBILITY[Text size and high-contrast controls]
    ACCESSIBILITY --> SAVE_ACCESS[(Save accessibility preferences)]
    APP --> RESET[Reset Demo Data]
    RESET --> INITIAL[Restore mock requests, volunteers, and messages]
