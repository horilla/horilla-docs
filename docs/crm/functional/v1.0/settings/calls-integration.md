# Call Integration

Turn calling on for the company, choose who can initiate calls, and add a calling provider.

## Call Integration

Go to **Settings → Integrations → Call Integration**. The page title is **Call Integration**. The description is “Connect a calling provider to make and log calls.”

Each user sets a caller ID from [My Settings → Calls](/crm/functional/v1.0/mysettings/calls).

**Call Settings** explains that call integration lets users make and receive calls directly from any record. The **Enable Call Integration** switch is on, and the status reads “Enabled — users can make and receive calls.” The **Access Control** and **Providers** tabs appear while the switch is on.

## Access Control

The tab line is “Choose who can initiate calls.” Three cards set who may use calling. The card in use is marked **Active**.

- **All Users** — every user in the company can use call integration. The card shows **Click To Activate** while another option is active.
- **Specific Roles** — only users with the selected roles can use call integration. The card shows **Click To Select**.
- **Specific Users** — only the selected people can use call integration. This card is **Active**, with **16 User(s)** and **Click To Add Or Remove Users**.

![Call Integration settings with Enable Call Integration on and the Access Control tab. Specific Users is Active for 16 users.](../assets/shots/guide-calls.png)

*Call Integration with the Access Control tab.*

## Providers

The **Providers** tab lists each saved provider with **Name**, **Provider**, **Status**, **Default Caller ID** and **Actions**. Status can be Active, Inactive or Testing. Actions are test connection, edit and delete. **Setup Guide** opens the provider setup notes. **Add** opens **Create Call Provider**. A new provider needs its auth token / API secret (the Mock provider has none); when editing, a blank secret keeps the stored one.

The settings page and its tabs need the change permission on call integration settings. The **Providers** tab is listed only for users who can view providers. Test connection, edit and delete show by their own provider permissions, **Add** shows only to users who can add providers, and users who cannot change providers see the status as text instead of a dropdown. The Specific Roles and Specific Users forms need at least one role or user (“Select at least one role.” / “Select at least one user.”).

![Providers tab with Support Desk on Exotel in Testing and Horilla Sales Line on Twilio as Inactive](../assets/shots/guide-calls-providers.png)

*The Providers tab with saved providers.*

### Add a provider

The fields change with the provider. Every provider asks for **Name**, **Provider**, **Status**, **Default Caller ID** and **Auth Token / API Secret**. The choices are Twilio, SignalWire (Beta), Telnyx (Beta), Sinch (Beta), Exotel (Beta) and Mock (Testing).

**SignalWire** also asks for **Account SID**, **API Base URL** and **Webhook Secret**.

![Create Call Provider for SignalWire with Name, Provider, Status, Default Caller ID, Auth Token, Account SID, API Base URL and Webhook Secret](../assets/shots/guide-calls-provider-signalwire.png)

*Create Call Provider for SignalWire.*

**Exotel** asks for **Account SID** and **API Key**. Twilio and Sinch ask for **Account SID**.

![Create Call Provider for Exotel with Account SID and API Key](../assets/shots/guide-calls-provider-exotel.png)

*Create Call Provider for Exotel.*

**Telnyx** asks for **Connection ID** and **Webhook Secret**. Mock adds no extra fields.

![Create Call Provider for Telnyx with Connection ID and Webhook Secret](../assets/shots/guide-calls-provider-telnyx.png)

*Create Call Provider for Telnyx.*
