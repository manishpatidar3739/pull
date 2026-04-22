import React from 'react';
import { ScrollView, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { Fonts } from '../theme/Fonts';

interface TermsAndConditionsContentProps {
  style?: ViewStyle;
}

const TermsAndConditionsContent: React.FC<TermsAndConditionsContentProps> = ({ style }) => {
  return (
    <ScrollView
      style={[styles.termsScrollView, style]}
      showsVerticalScrollIndicator={true}
      nestedScrollEnabled={true}
    >
      <Text style={styles.termsHeading}>PULL SOCIAL APP TERMS AND CONDITIONS</Text>
      <Text style={styles.termsText}>Last Updated: March 5, 2026</Text>

      <Text style={styles.termsHeading}>1. Acceptance of the Terms</Text>
      <Text style={styles.termsText}>
        These Terms and Conditions (the "Terms") constitute a legally binding agreement between Pull Social App LLC (doing business as "Pull," "we," "us," or "our") and you ("you" or "User") governing your access to and use of the Pull mobile application and related services (collectively, the "Services"). By accessing, registering for, or using the Services, you agree to be bound by these Terms and our Privacy Policy. If you do not agree to these Terms and our Privacy Policy, you may not access or use the Services.
      </Text>
      <Text style={styles.termsText}>
        Pull reserves the right to change or update these Terms from time to time. You are responsible for informing yourself of any updates to these Terms. Any significant changes in the Terms will be notified by an announcement and/or an email to active users.
      </Text>

      <Text style={styles.termsHeading}>2. Eligibility and Age Requirement</Text>
      <Text style={styles.termsText}>
        Pull is intended only for users who are eighteen (18) years of age or older or otherwise meet the applicable minimum age required to use the Services. By accessing or using the Services, you represent and warrant that you meet the applicable age eligibility requirements and are legally capable of entering into a binding contract. Users who do not meet the applicable age requirements are strictly prohibited from creating an account or using the Services. Pull does not knowingly collect personal information from individuals who do not meet the applicable minimum age requirements.
      </Text>

      <Text style={styles.termsHeading}>3. Privacy Policy</Text>
      <Text style={styles.termsText}>
        Your use of the Services is subject to our Privacy Policy, which explains how we collect, use, store, and disclose information. The Privacy Policy is incorporated into these Terms by reference.
      </Text>

      <Text style={styles.termsHeading}>4. Accounts and Registration</Text>
      <Text style={styles.termsText}>
        To access our Services, you are required to create an account. You agree to provide accurate, current, and complete information and to keep your account information up to date. You are responsible for maintaining the confidentiality of your login credentials and for all activity that occurs under your account. Pull is not responsible for unauthorized access resulting from your failure to safeguard your credentials.
      </Text>

      <Text style={styles.termsHeading}>5. Acceptable Use Policy</Text>
      <Text style={styles.termsText}>
        You agree to use Pull only for lawful purposes and in a way that does not infringe the rights of or restrict or inhibit anyone else's use and enjoyment of Pull.
      </Text>

      <Text style={styles.termsHeading}>User Content</Text>
      <Text style={styles.termsText}>
        "User Content" means any text, images, polls (also referred to as "pulls"), comments, messages, or other material submitted, posted, or displayed through the Services. You retain ownership of your User Content. By submitting User Content, you grant Pull a non-exclusive, worldwide, royalty-free, sublicensable license to use, host, store, cache, display, reproduce, modify, and distribute such content solely in connection with operating, improving, and promoting the Services.
      </Text>

      <Text style={styles.termsHeading}>Prohibited Conduct</Text>
      <Text style={styles.termsText}>
        You agree not to post, upload, transmit, or otherwise make available any content that:
        {"\n"}• Is unlawful, threatening, abusive, harassing, defamatory, or hateful;
        {"\n"}• Is sexually explicit, pornographic, or harmful to minors;
        {"\n"}• Infringes intellectual property, privacy, publicity, or other rights;
        {"\n"}• Is false, misleading, or deceptive;
        {"\n"}• Contains malware, viruses, or malicious code;
        {"\n"}• Constitutes spam, unauthorized advertising, or solicitation;
        {"\n"}• Violates any applicable law or regulation.
      </Text>

      <Text style={styles.termsHeading}>6. Anonymous Posting and User Identity</Text>
      <Text style={styles.termsText}>
        Pull allows users to post content anonymously. While Pull may not publicly display the identity of anonymous posters, Pull reserves the right to identify and disclose the identity of any user if necessary to comply with applicable law, enforce these Terms, or investigate suspected illegal activity.
      </Text>

      <Text style={styles.termsHeading}>7. Monitoring and Enforcement</Text>
      <Text style={styles.termsText}>
        Pull reserves the right, but does not assume the obligation, to monitor User Content and user activity. We may remove or restrict access to any content or account at any time, with or without notice, for conduct we believe violates these Terms.
      </Text>

      <Text style={styles.termsHeading}>8. Third-Party Services and Links</Text>
      <Text style={styles.termsText}>
        The Services may contain links to or integration with third-party websites not owned or controlled by Pull. Pull is not responsible for the content, policies, or practices of third parties.
      </Text>

      <Text style={styles.termsHeading}>9. Intellectual Property</Text>
      <Text style={styles.termsText}>
        All content and materials provided by Pull (excluding User Content) are owned by Pull or licensed to Pull and are protected by intellectual property laws. You agree not to reproduce, distribute, or publicly display any part of them without Pull's express written permission.
      </Text>

      <Text style={styles.termsHeading}>10. Termination</Text>
      <Text style={styles.termsText}>
        Pull may suspend or terminate your account or access to the Services at any time, with or without notice, for any reason, including violation of these Terms. Upon termination, your right to use the Services immediately ceases.
      </Text>

      <Text style={styles.termsHeading}>11. Disclaimer of Warranties</Text>
      <Text style={styles.termsText}>
        THE SERVICES ARE PROVIDED "AS IS" AND "AS AVAILABLE." TO THE MAXIMUM EXTENT PERMITTED BY LAW, PULL DISCLAIMS ALL WARRANTIES, EXPRESS OR IMPLIED. PULL DOES NOT PROVIDE LEGAL, FINANCIAL, MEDICAL, OR OTHER PROFESSIONAL ADVICE.
      </Text>

      <Text style={styles.termsHeading}>12. Limitation of Liability</Text>
      <Text style={styles.termsText}>
        TO THE MAXIMUM EXTENT PERMITTED BY LAW, IN NO EVENT SHALL PULL BE LIABLE FOR ANY USE, INTERRUPTION, DELAY OR INABILITY TO USE THE SERVICES, LOST REVENUES OR PROFITS, OR LOSS OF DATA.
      </Text>

      <Text style={styles.termsHeading}>13. Governing Law and Venue</Text>
      <Text style={styles.termsText}>
        These Terms are governed by and construed in accordance with the laws of the State of Florida. Any disputes shall be resolved exclusively in the state or federal courts located in Broward County, Florida.
      </Text>

      <Text style={styles.termsHeading}>14. Contact Information</Text>
      <Text style={styles.termsText}>
        Pull Social App LLC
        {"\n"}Email: info@pullapp.net
      </Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  termsScrollView: {
    flex: 1,
  },
  termsText: {
    fontSize: 14,
    lineHeight: 22,
    fontFamily: Fonts.regular,
    color: '#9ca3af',
    marginBottom: 16,
  },
  termsHeading: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: Fonts.semiBold,
    color: '#9ca3af',
    marginTop: 12,
    marginBottom: 8,
  },
});

export default TermsAndConditionsContent;
