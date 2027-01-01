<img src="../logo.svg" width="32" height="32" align="left" alt=""> **ImHuman** · Interview shortlist

# Draft a candidate invitation in Zapier Tables

Make one reusable draft for each job. Your table holds the job title, a public Gate Link, the draft and a link back to your private employer workspace. You send the message. Applicants choose whether to share a result. No applicant names, email addresses, credentials or assessment results go in the table.

## Try it with the sample job

[Preview the invitation and download a sample for another role](https://imhuman.cc/gate-link/zapier?utm_source=github&utm_medium=template&utm_campaign=shortlist), or use the Backend engineer example here.

1. Download [interview-shortlist.csv](./interview-shortlist.csv) using the raw download button. Import it as a new private table called **Interview shortlist** in Zapier Tables. Keep the first row as headers.
2. Check the fields. Use text for **Role**, URL or text for **Gate Link** and **Review**, and long text for **Invitation**. If the importer skips empty columns, add them with those exact names.
3. The sample link opens an [example result](https://imhuman.cc/sample-passport?field=software-eng&checks=skill_sandbox&opens=1&utm_source=github&utm_medium=template&utm_campaign=shortlist). It cannot accept a submission. Keep it for testing only.

## Set up the two steps

Paste [setup.txt](./setup.txt) into Zapier Copilot or configure these steps yourself.

1. Choose **Zapier Tables → New Record** on Interview shortlist. Test the trigger and choose the Backend engineer row. Using New Record keeps the draft update from triggering itself.
2. Choose **Zapier Tables → Update Record** on the same table. Set **Record ID** to the trigger’s Record ID field so it changes with each row. Leave Role and Gate Link blank in this action, including any URL and Label inputs. This keeps the original job details intact.
3. Set **Invitation** to the text below. Replace each bracketed label with the matching field from the trigger using the field picker. If Gate Link has separate URL and Label fields, use the URL from the trigger. Avoid pasting the sample address because every job would then send applicants to that same example. Set **Review** to `https://imhuman.cc/app?tab=employer`.

> Thanks for applying for [Role]. Before we meet, please open [Gate Link] to see the requested checks. It is free for you. You decide whether to share your result with us. Reply here if you need another way to do the check.

Test the action. The same row should now have a draft that begins “Thanks for applying for Backend engineer” and contains the sample link. Review should open the employer workspace or take you to sign-in. Check both fields before publishing the Zap.

## Use it for your next interview

[Create a free Gate Link for your role](https://imhuman.cc/gate-link?field=software-eng&checks=skill_sandbox&from=zapier&utm_source=github&utm_medium=template&utm_campaign=shortlist) and check the requirements. Add a new row with the job title and its Gate Link. For a Pending row, tick its checkbox, choose **Automate records**, select the Zap and click **Send to Zap workflows**.

Check the draft and open its link to confirm the employer and job. Paste only **Invitation** into your hiring system. Use **Review** yourself after the candidate has shared a result. Opening a shared result costs one credit. The Zap sends no email, purchases no credits and makes no hiring decisions.

You may copy and adapt the sample file, message and setup instructions for your hiring workflow.
