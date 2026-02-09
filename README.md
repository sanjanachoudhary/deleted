# Delete Request Form

This project contains a delete request form that sends email notifications when users submit delete requests. The form uses EmailJS to send emails without requiring a backend.

## Files Included

- `delete_form.html` - The main HTML form with styling and functionality
- `email_config.js` - JavaScript configuration for EmailJS
- `email_template.txt` - Template for the notification email

## Setup Instructions

1. Make sure you have the correct service ID, template ID, and public API key in both the HTML file and JS file
2. In EmailJS dashboard, create a template with the following variables:
   - `user_name`
   - `user_email`
   - `user_id`
   - `reason`
   - `request_type`
   - `timestamp`

3. Update the email template in your EmailJS dashboard with the content from `email_template.txt`

## How It Works

1. Users fill out the delete request form with their information
2. Upon submission, the form collects all the data
3. EmailJS sends an email notification to the configured recipient
4. The user sees a success message confirming their request was received

## Customization

You can customize the form fields, styling, and email template to suit your specific needs.