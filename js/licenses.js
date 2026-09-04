/* =====================================================================
   License Picker Pro — licenses.js
   Standard, publicly-published open-source license texts as template
   strings, plus the metadata used to render the comparison grid.
   Placeholders are substituted by app.js via LP.renderLicense().
   Classic script (no modules). Loaded BEFORE js/app.js.
   ===================================================================== */
(function () {
  'use strict';

  /* =================================================================
     LICENSE TEXTS
     Each template uses its own conventional placeholder tokens:
       [year]      -> copyright year
       [fullname]  -> copyright holder / author name
       [project]   -> project name (Apache-2.0 boilerplate notice only)
     ================================================================= */

  var MIT = 'MIT License\n' +
'\n' +
'Copyright (c) [year] [fullname]\n' +
'\n' +
'Permission is hereby granted, free of charge, to any person obtaining a copy\n' +
'of this software and associated documentation files (the "Software"), to deal\n' +
'in the Software without restriction, including without limitation the rights\n' +
'to use, copy, modify, merge, publish, distribute, sublicense, and/or sell\n' +
'copies of the Software, and to permit persons to whom the Software is\n' +
'furnished to do so, subject to the following conditions:\n' +
'\n' +
'The above copyright notice and this permission notice shall be included in all\n' +
'copies or substantial portions of the Software.\n' +
'\n' +
'THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\n' +
'IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\n' +
'FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\n' +
'AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\n' +
'LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\n' +
'OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\n' +
'SOFTWARE.\n';

  var BSD3 = 'BSD 3-Clause License\n' +
'\n' +
'Copyright (c) [year], [fullname]\n' +
'All rights reserved.\n' +
'\n' +
'Redistribution and use in source and binary forms, with or without\n' +
'modification, are permitted provided that the following conditions are met:\n' +
'\n' +
'1. Redistributions of source code must retain the above copyright notice, this\n' +
'   list of conditions and the following disclaimer.\n' +
'\n' +
'2. Redistributions in binary form must reproduce the above copyright notice,\n' +
'   this list of conditions and the following disclaimer in the documentation\n' +
'   and/or other materials provided with the distribution.\n' +
'\n' +
'3. Neither the name of the copyright holder nor the names of its\n' +
'   contributors may be used to endorse or promote products derived from\n' +
'   this software without specific prior written permission.\n' +
'\n' +
'THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"\n' +
'AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE\n' +
'IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE\n' +
'ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE\n' +
'LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR\n' +
'CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF\n' +
'SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS\n' +
'INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN\n' +
'CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)\n' +
'ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE\n' +
'POSSIBILITY OF SUCH DAMAGE.\n';

  var ISC = 'ISC License\n' +
'\n' +
'Copyright (c) [year], [fullname]\n' +
'\n' +
'Permission to use, copy, modify, and/or distribute this software for any\n' +
'purpose with or without fee is hereby granted, provided that the above\n' +
'copyright notice and this permission notice appear in all copies.\n' +
'\n' +
'THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES\n' +
'WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF\n' +
'MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR\n' +
'ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES\n' +
'WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN\n' +
'ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF OR\n' +
'IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.\n';

  var UNLICENSE = 'This is free and unencumbered software released into the public domain.\n' +
'\n' +
'Anyone is free to copy, modify, publish, use, compile, sell, or\n' +
'distribute this software, either in source code form or as a compiled\n' +
'binary, for any purpose, commercial or non-commercial, and by any\n' +
'means.\n' +
'\n' +
'In jurisdictions that recognize copyright laws, the author or authors\n' +
'of this software dedicate any and all copyright interest in the\n' +
'software to the public domain. We make this dedication for the benefit\n' +
'of the public at large and to the detriment of our heirs and\n' +
'successors. We intend this dedication to be an overt act of\n' +
'relinquishment in perpetuity of all present and future rights to this\n' +
'software under copyright law.\n' +
'\n' +
'THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\n' +
'IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\n' +
'FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\n' +
'AUTHORS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN\n' +
'ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION\n' +
'WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.\n' +
'\n' +
'For more information, please refer to <https://unlicense.org>\n';

  var APACHE2 =
'                                 Apache License\n' +
'                           Version 2.0, January 2004\n' +
'                        http://www.apache.org/licenses/\n' +
'\n' +
'   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION\n' +
'\n' +
'   1. Definitions.\n' +
'\n' +
'      "License" shall mean the terms and conditions for use, reproduction,\n' +
'      and distribution as defined by Sections 1 through 9 of this document.\n' +
'\n' +
'      "Licensor" shall mean the copyright owner or entity authorized by\n' +
'      the copyright owner that is granting the License.\n' +
'\n' +
'      "Legal Entity" shall mean the union of the acting entity and all\n' +
'      other entities that control, are controlled by, or are under common\n' +
'      control with that entity. For the purposes of this definition,\n' +
'      "control" means (i) the power, direct or indirect, to cause the\n' +
'      direction or management of such entity, whether by contract or\n' +
'      otherwise, or (ii) ownership of fifty percent (50%) or more of the\n' +
'      outstanding shares, or (iii) beneficial ownership of such entity.\n' +
'\n' +
'      "You" (or "Your") shall mean an individual or Legal Entity\n' +
'      exercising permissions granted by this License.\n' +
'\n' +
'      "Source" form shall mean the preferred form for making modifications,\n' +
'      including but not limited to software source code, documentation\n' +
'      source, and configuration files.\n' +
'\n' +
'      "Object" form shall mean any form resulting from mechanical\n' +
'      transformation or translation of a Source form, including but\n' +
'      not limited to compiled object code, generated documentation,\n' +
'      and conversions to other media types.\n' +
'\n' +
'      "Work" shall mean the work of authorship, whether in Source or\n' +
'      Object form, made available under the License, as indicated by a\n' +
'      copyright notice that is included in or attached to the work\n' +
'      (an example is provided in the Appendix below).\n' +
'\n' +
'      "Derivative Works" shall mean any work, whether in Source or Object\n' +
'      form, that is based on (or derived from) the Work and for which the\n' +
'      editorial revisions, annotations, elaborations, or other modifications\n' +
'      represent, as a whole, an original work of authorship. For the\n' +
'      purposes of this License, Derivative Works shall not include works\n' +
'      that remain separable from, or merely link (or bind by name) to the\n' +
'      interfaces of, the Work and Derivative Works thereof.\n' +
'\n' +
'      "Contribution" shall mean any work of authorship, including the\n' +
'      original version of the Work and any modifications or additions to\n' +
'      that Work or Derivative Works thereof, that is intentionally submitted\n' +
'      to Licensor for inclusion in the Work by the copyright owner or by an\n' +
'      individual or Legal Entity authorized to submit on behalf of the\n' +
'      copyright owner. For the purposes of this definition, "submitted"\n' +
'      means any form of electronic, verbal, or written communication sent\n' +
'      to the Licensor or its representatives, including but not limited to\n' +
'      communication on electronic mailing lists, source code control\n' +
'      systems, and issue tracking systems that are managed by, or on behalf\n' +
'      of, the Licensor for the purpose of discussing and improving the\n' +
'      Work, but excluding communication that is conspicuously marked or\n' +
'      otherwise designated in writing by the copyright owner as "Not a\n' +
'      Contribution."\n' +
'\n' +
'      "Contributor" shall mean Licensor and any individual or Legal Entity\n' +
'      on behalf of whom a Contribution has been received by Licensor and\n' +
'      subsequently incorporated within the Work.\n' +
'\n' +
'   2. Grant of Copyright License. Subject to the terms and conditions of\n' +
'      this License, each Contributor hereby grants to You a perpetual,\n' +
'      worldwide, non-exclusive, no-charge, royalty-free, irrevocable\n' +
'      copyright license to reproduce, prepare Derivative Works of,\n' +
'      publicly display, publicly perform, sublicense, and distribute the\n' +
'      Work and such Derivative Works in Source or Object form.\n' +
'\n' +
'   3. Grant of Patent License. Subject to the terms and conditions of\n' +
'      this License, each Contributor hereby grants to You a perpetual,\n' +
'      worldwide, non-exclusive, no-charge, royalty-free, irrevocable\n' +
'      (except as stated in this section) patent license to make, have made,\n' +
'      use, offer to sell, sell, import, and otherwise transfer the Work,\n' +
'      where such license applies only to those patent claims licensable\n' +
'      by such Contributor that are necessarily infringed by their\n' +
'      Contribution(s) alone or by combination of their Contribution(s)\n' +
'      with the Work to which such Contribution(s) was submitted. If You\n' +
'      institute patent litigation against any entity (including a\n' +
'      cross-claim or counterclaim in a lawsuit) alleging that the Work\n' +
'      or a Contribution incorporated within the Work constitutes direct\n' +
'      or contributory patent infringement, then any patent licenses\n' +
'      granted to You under this License for that Work shall terminate\n' +
'      as of the date such litigation is filed.\n' +
'\n' +
'   4. Redistribution. You may reproduce and distribute copies of the\n' +
'      Work or Derivative Works thereof in any medium, with or without\n' +
'      modifications, and in Source or Object form, provided that You\n' +
'      meet the following conditions:\n' +
'\n' +
'      (a) You must give any other recipients of the Work or Derivative\n' +
'          Works a copy of this License; and\n' +
'\n' +
'      (b) You must cause any modified files to carry prominent notices\n' +
'          stating that You changed the files; and\n' +
'\n' +
'      (c) You must retain, in the Source form of any Derivative Works\n' +
'          that You distribute, all copyright, patent, trademark, and\n' +
'          attribution notices from the Source form of the Work,\n' +
'          excluding those notices that do not pertain to any part of\n' +
'          the Derivative Works; and\n' +
'\n' +
'      (d) If the Work includes a "NOTICE" text file as part of its\n' +
'          distribution, then any Derivative Works that You distribute must\n' +
'          include a readable copy of the attribution notices contained\n' +
'          within such NOTICE file, excluding those notices that do not\n' +
'          pertain to any part of the Derivative Works, in at least one\n' +
'          of the following places: within a NOTICE text file distributed\n' +
'          as part of the Derivative Works; within the Source form or\n' +
'          documentation, if provided along with the Derivative Works; or,\n' +
'          within a display generated by the Derivative Works, if and\n' +
'          wherever such third-party notices normally appear. The contents\n' +
'          of the NOTICE file are for informational purposes only and\n' +
'          do not modify the License. You may add Your own attribution\n' +
'          notices within Derivative Works that You distribute, alongside\n' +
'          or as an addendum to the NOTICE text from the Work, provided\n' +
'          that such additional attribution notices cannot be construed\n' +
'          as modifying the License.\n' +
'\n' +
'      You may add Your own copyright statement to Your modifications and\n' +
'      may provide additional or different license terms and conditions\n' +
'      for use, reproduction, or distribution of Your modifications, or\n' +
'      for any such Derivative Works as a whole, provided Your use,\n' +
'      reproduction, and distribution of the Work otherwise complies with\n' +
'      the conditions stated in this License.\n' +
'\n' +
'   5. Submission of Contributions. Unless You explicitly state otherwise,\n' +
'      any Contribution intentionally submitted for inclusion in the Work\n' +
'      by You to the Licensor shall be under the terms and conditions of\n' +
'      this License, without any additional terms or conditions.\n' +
'      Notwithstanding the above, nothing herein shall supersede or modify\n' +
'      the terms of any separate license agreement you may have executed\n' +
'      with Licensor regarding such Contributions.\n' +
'\n' +
'   6. Trademarks. This License does not grant permission to use the trade\n' +
'      names, trademarks, service marks, or product names of the Licensor,\n' +
'      except as required for reasonable and customary use in describing\n' +
'      the origin of the Work and reproducing the content of the NOTICE\n' +
'      file.\n' +
'\n' +
'   7. Disclaimer of Warranty. Unless required by applicable law or\n' +
'      agreed to in writing, Licensor provides the Work (and each\n' +
'      Contributor provides its Contributions) on an "AS IS" BASIS,\n' +
'      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or\n' +
'      implied, including, without limitation, any warranties or conditions\n' +
'      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A\n' +
'      PARTICULAR PURPOSE. You are solely responsible for determining the\n' +
'      appropriateness of using or redistributing the Work and assume any\n' +
'      risks associated with Your exercise of permissions under this License.\n' +
'\n' +
'   8. Limitation of Liability. In no event and under no legal theory,\n' +
'      whether in tort (including negligence), contract, or otherwise,\n' +
'      unless required by applicable law (such as deliberate and grossly\n' +
'      negligent acts) or agreed to in writing, shall any Contributor be\n' +
'      liable to You for damages, including any direct, indirect, special,\n' +
'      incidental, or consequential damages of any character arising as a\n' +
'      result of this License or out of the use or inability to use the\n' +
'      Work (including but not limited to damages for loss of goodwill,\n' +
'      work stoppage, computer failure or malfunction, or any and all\n' +
'      other commercial damages or losses), even if such Contributor\n' +
'      has been advised of the possibility of such damages.\n' +
'\n' +
'   9. Accepting Warranty or Additional Liability. While redistributing\n' +
'      the Work or Derivative Works thereof, You may choose to offer,\n' +
'      and charge a fee for, acceptance of support, warranty, indemnity,\n' +
'      or other liability obligations and/or rights consistent with this\n' +
'      License. However, in accepting such obligations, You may act only\n' +
'      on Your own behalf and on Your sole responsibility, not on behalf\n' +
'      of any other Contributor, and only if You agree to indemnify,\n' +
'      defend, and hold each Contributor harmless for any liability\n' +
'      incurred by, or claims asserted against, such Contributor by reason\n' +
'      of your accepting any such warranty or additional liability.\n' +
'\n' +
'   END OF TERMS AND CONDITIONS\n' +
'\n' +
'   APPENDIX: How to apply the Apache License to your work.\n' +
'\n' +
'      To apply the Apache License to your work, attach the following\n' +
'      boilerplate notice, with the fields enclosed by brackets "[]"\n' +
'      replaced with your own identifying information. (Don\'t include\n' +
'      the brackets!)  The text should be enclosed in the appropriate\n' +
'      comment syntax for the file format. We also recommend that a\n' +
'      file or class name and description of purpose be included on the\n' +
'      same "printed page" as the copyright notice for easier\n' +
'      identification within third-party archives.\n' +
'\n' +
'   Copyright [year] [fullname]\n' +
'\n' +
'   Licensed under the Apache License, Version 2.0 (the "License");\n' +
'   you may not use this file except in compliance with the License.\n' +
'   You may obtain a copy of the License at\n' +
'\n' +
'       http://www.apache.org/licenses/LICENSE-2.0\n' +
'\n' +
'   Unless required by applicable law or agreed to in writing, software\n' +
'   distributed under the License is distributed on an "AS IS" BASIS,\n' +
'   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.\n' +
'   See the License for the specific language governing permissions and\n' +
'   limitations under the License.\n';

  var MPL2 =
'Mozilla Public License Version 2.0\n' +
'==================================\n' +
'\n' +
'1. Definitions\n' +
'--------------\n' +
'\n' +
'1.1. "Contributor"\n' +
'    means each individual or legal entity that creates, contributes to\n' +
'    the creation of, or owns Covered Software.\n' +
'\n' +
'1.2. "Contributor Version"\n' +
'    means the combination of the Contributions of others (if any) used\n' +
'    by a Contributor and that particular Contributor\'s Contribution.\n' +
'\n' +
'1.3. "Contribution"\n' +
'    means Covered Software of a particular Contributor.\n' +
'\n' +
'1.4. "Covered Software"\n' +
'    means Source Code Form to which the initial Contributor has attached\n' +
'    the notice in Exhibit A, the Executable Form of such Source Code\n' +
'    Form, and Modifications of such Source Code Form, in each case\n' +
'    including portions thereof.\n' +
'\n' +
'1.5. "Incompatible With Secondary Licenses"\n' +
'    means\n' +
'\n' +
'    (a) that the initial Contributor has attached the notice described\n' +
'        in Exhibit B to the Covered Software; or\n' +
'\n' +
'    (b) that the Covered Software was made available under the terms of\n' +
'        version 1.1 or earlier of the License, but not also under the\n' +
'        terms of a Secondary License.\n' +
'\n' +
'1.6. "Executable Form"\n' +
'    means any form of the work other than Source Code Form.\n' +
'\n' +
'1.7. "Larger Work"\n' +
'    means a work that combines Covered Software with other material, in\n' +
'    a separate file or files, that is not Covered Software.\n' +
'\n' +
'1.8. "License"\n' +
'    means this document.\n' +
'\n' +
'1.9. "Licensable"\n' +
'    means having the right to grant, to the maximum extent possible,\n' +
'    whether at the time of the initial grant or subsequently, any and\n' +
'    all of the rights conveyed by this License.\n' +
'\n' +
'1.10. "Modifications"\n' +
'    means any of the following:\n' +
'\n' +
'    (a) any file in Source Code Form that results from an addition to,\n' +
'        deletion from, or modification of the contents of Covered\n' +
'        Software; or\n' +
'\n' +
'    (b) any new file in Source Code Form that contains any Covered\n' +
'        Software.\n' +
'\n' +
'1.11. "Patent Claims" of a Contributor\n' +
'    means any patent claim(s), including without limitation, method,\n' +
'    process, and apparatus claims, in any patent Licensable by such\n' +
'    Contributor that would be infringed, but for the grant of the\n' +
'    License, by the making, using, selling, offering for sale, having\n' +
'    made, import, or transfer of either its Contributions or its\n' +
'    Contributor Version.\n' +
'\n' +
'1.12. "Secondary License"\n' +
'    means either the GNU General Public License, Version 2.0, the GNU\n' +
'    Lesser General Public License, Version 2.1, the GNU Affero General\n' +
'    Public License, Version 3.0, or any later versions of those\n' +
'    licenses.\n' +
'\n' +
'1.13. "Source Code Form"\n' +
'    means the form of the work preferred for making modifications.\n' +
'\n' +
'1.14. "You" (or "Your")\n' +
'    means an individual or a legal entity exercising rights under this\n' +
'    License. For legal entities, "You" includes any entity that\n' +
'    controls, is controlled by, or is under common control with You. For\n' +
'    purposes of this definition, "control" means (a) the power, direct\n' +
'    or indirect, to cause the direction or management of such entity,\n' +
'    whether by contract or otherwise, or (b) ownership of more than\n' +
'    fifty percent (50%) of the outstanding shares or beneficial\n' +
'    ownership of such entity.\n' +
'\n' +
'2. License Grants and Conditions\n' +
'---------------------------------\n' +
'\n' +
'2.1. Grants\n' +
'\n' +
'Each Contributor hereby grants You a world-wide, royalty-free,\n' +
'non-exclusive license:\n' +
'\n' +
'(a) under intellectual property rights (other than patent or trademark)\n' +
'    Licensable by such Contributor to use, reproduce, make available,\n' +
'    modify, display, perform, distribute, and otherwise exploit its\n' +
'    Contributions, either on an unmodified basis, with Modifications, or\n' +
'    as part of a Larger Work; and\n' +
'\n' +
'(b) under Patent Claims of such Contributor to make, use, sell, offer\n' +
'    for sale, have made, import, and otherwise transfer either its\n' +
'    Contributions or its Contributor Version.\n' +
'\n' +
'2.2. Effective Date\n' +
'\n' +
'The licenses granted in Section 2.1 with respect to any Contribution\n' +
'become effective for each Contribution on the date the Contributor\n' +
'first distributes such Contribution.\n' +
'\n' +
'2.3. Limitations on Grant Scope\n' +
'\n' +
'The licenses granted in this Section 2 are the only rights granted under\n' +
'this License. No additional rights or licenses will be implied from the\n' +
'distribution or licensing of Covered Software under this License.\n' +
'Notwithstanding Section 2.1(b) above, no patent license is granted by a\n' +
'Contributor:\n' +
'\n' +
'(a) for any code that a Contributor has removed from Covered Software;\n' +
'    or\n' +
'\n' +
'(b) for infringements caused by: (i) Your and any other third party\'s\n' +
'    modifications of Covered Software, or (ii) the combination of its\n' +
'    Contributions with other software (except as part of its\n' +
'    Contributor Version); or\n' +
'\n' +
'(c) under Patent Claims infringed by Covered Software in the absence of\n' +
'    its Contributions.\n' +
'\n' +
'This License does not grant any rights in the trademarks, service marks,\n' +
'or logos of any Contributor (except as may be necessary to comply with\n' +
'the notice requirements in Section 3.4).\n' +
'\n' +
'2.4. Subsequent Licenses\n' +
'\n' +
'No Contributor makes additional grants as a result of Your choice to\n' +
'distribute the Covered Software under a subsequent version of this\n' +
'License (see Section 10.2) or under the terms of a Secondary License (if\n' +
'permitted under the terms of Section 3.3).\n' +
'\n' +
'2.5. Representation\n' +
'\n' +
'Each Contributor represents that the Contributor believes its\n' +
'Contributions are its original creation(s) or it has sufficient rights\n' +
'to grant the rights to its Contributions conveyed by this License.\n' +
'\n' +
'2.6. Fair Use\n' +
'\n' +
'This License is not intended to limit any rights You have under\n' +
'applicable copyright doctrines of fair use, fair dealing, or other\n' +
'equivalents.\n' +
'\n' +
'2.7. Conditions\n' +
'\n' +
'Sections 3.1, 3.2, 3.3, and 3.4 are conditions of the license granted in\n' +
'Section 2.1.\n' +
'\n' +
'3. Responsibilities\n' +
'--------------------\n' +
'\n' +
'3.1. Distribution of Source Form\n' +
'\n' +
'All distribution of Covered Software in Source Code Form, including any\n' +
'Modifications that You create or to which You contribute, must be under\n' +
'the terms of this License. You must inform recipients that the Source\n' +
'Code Form of the Covered Software is governed by the terms of this\n' +
'License, and how they can obtain a copy of this License. You may not\n' +
'attempt to alter or restrict the recipients\' rights in the Source Code\n' +
'Form.\n' +
'\n' +
'3.2. Distribution of Executable Form\n' +
'\n' +
'If You distribute Covered Software in Executable Form then:\n' +
'\n' +
'(a) such Covered Software must also be made available in Source Code\n' +
'    Form, as described in Section 3.1, and You must inform recipients of\n' +
'    the Executable Form how they can obtain a copy of such Source Code\n' +
'    Form by reasonable means in a timely manner, at a charge no more\n' +
'    than the cost of distribution to the recipient; and\n' +
'\n' +
'(b) You may distribute such Executable Form under the terms of this\n' +
'    License, or sublicense it under different terms, provided that the\n' +
'    license for the Executable Form does not attempt to limit or alter\n' +
'    the recipients\' rights in the Source Code Form under this License.\n' +
'\n' +
'3.3. Distribution of a Larger Work\n' +
'\n' +
'You may create and distribute a Larger Work under terms of Your choice,\n' +
'provided that You also comply with the requirements of this License for\n' +
'the Covered Software. If the Larger Work is a combination of Covered\n' +
'Software with a work governed by one or more Secondary Licenses, and the\n' +
'Covered Software is not Incompatible With Secondary Licenses, this\n' +
'License permits You to additionally distribute such Covered Software\n' +
'under the terms of such Secondary License(s), so that the recipient of\n' +
'the Larger Work may, at their option, further distribute the Covered\n' +
'Software under the terms of either this License or such Secondary\n' +
'License(s).\n' +
'\n' +
'3.4. Notices\n' +
'\n' +
'You may not remove or alter the substance of any license notices\n' +
'(including copyright notices, patent notices, disclaimers of warranty,\n' +
'or limitations of liability) contained within the Source Code Form of\n' +
'the Covered Software, except that You may alter any license notices to\n' +
'the extent required to remedy known factual inaccuracies.\n' +
'\n' +
'3.5. Application of Additional Terms\n' +
'\n' +
'You may choose to offer, and to charge a fee for, warranty, support,\n' +
'indemnity or liability obligations to one or more recipients of Covered\n' +
'Software. However, You may do so only on Your own behalf, and not on\n' +
'behalf of any Contributor. You must make it absolutely clear that any\n' +
'such warranty, support, indemnity, or liability obligation is offered by\n' +
'You alone, and You hereby agree to indemnify every Contributor for any\n' +
'liability incurred by such Contributor as a result of warranty, support,\n' +
'indemnity or liability terms You offer. You may include additional\n' +
'disclaimers of warranty and limitations of liability specific to any\n' +
'jurisdiction.\n' +
'\n' +
'4. Inability to Comply Due to Statute or Regulation\n' +
'-----------------------------------------------------\n' +
'\n' +
'If it is impossible for You to comply with any of the terms of this\n' +
'License with respect to some or all of the Covered Software due to\n' +
'statute, judicial order, or regulation then You must: (a) comply with\n' +
'the terms of this License to the maximum extent possible; and (b)\n' +
'describe the limitations and the code they affect. Such description must\n' +
'be placed in a text file included with all distributions of the Covered\n' +
'Software under this License. Except to the extent prohibited by statute\n' +
'or regulation, such description must be sufficiently detailed for a\n' +
'recipient of ordinary skill to be able to understand it.\n' +
'\n' +
'5. Termination\n' +
'---------------\n' +
'\n' +
'5.1. The rights granted under this License will terminate automatically\n' +
'if You fail to comply with any of its terms. However, if You become\n' +
'compliant, then the rights granted under this License from a particular\n' +
'Contributor are reinstated (a) provisionally, unless and until such\n' +
'Contributor explicitly and finally terminates Your grants, and (b) on an\n' +
'ongoing basis, if such Contributor fails to notify You of the\n' +
'non-compliance by some reasonable means prior to 60 days after You have\n' +
'come back into compliance.\n' +
'\n' +
'5.2. If You initiate litigation against any entity by asserting a patent\n' +
'infringement claim (excluding declaratory judgment actions,\n' +
'counter-claims, and cross-claims) alleging that a Contributor Version\n' +
'directly or indirectly infringes any patent, then the rights granted to\n' +
'You by any and all Contributors for the Covered Software under Section\n' +
'2.1 of this License shall terminate.\n' +
'\n' +
'5.3. In the event of termination under Sections 5.1 or 5.2 above, all\n' +
'end user license agreements (excluding distributors and resellers) which\n' +
'have been validly granted by You or Your distributors under this License\n' +
'prior to termination shall survive termination.\n' +
'\n' +
'6. Disclaimer of Warranty\n' +
'---------------------------\n' +
'\n' +
'Covered Software is provided under this License on an "as is" basis,\n' +
'without warranty of any kind, either expressed, implied, or statutory,\n' +
'including, without limitation, warranties that the Covered Software is\n' +
'free of defects, merchantable, fit for a particular purpose or\n' +
'non-infringing. The entire risk as to the quality and performance of the\n' +
'Covered Software is with You. Should any Covered Software prove\n' +
'defective in any respect, You (not any Contributor) assume the cost of\n' +
'any necessary servicing, repair, or correction. This disclaimer of\n' +
'warranty constitutes an essential part of this License. No use of any\n' +
'Covered Software is authorized under this License except under this\n' +
'disclaimer.\n' +
'\n' +
'7. Limitation of Liability\n' +
'----------------------------\n' +
'\n' +
'Under no circumstances and under no legal theory, whether tort\n' +
'(including negligence), contract, or otherwise, shall any Contributor,\n' +
'or anyone who distributes Covered Software as permitted above, be\n' +
'liable to You for any direct, indirect, special, incidental, or\n' +
'consequential damages of any character including, without limitation,\n' +
'damages for lost profits, loss of goodwill, work stoppage, computer\n' +
'failure or malfunction, or any and all other commercial damages or\n' +
'losses, even if such party shall have been informed of the possibility\n' +
'of such damages. This limitation of liability shall not apply to\n' +
'liability for death or personal injury resulting from such party\'s\n' +
'negligence to the extent applicable law prohibits such limitation. Some\n' +
'jurisdictions do not allow the exclusion or limitation of incidental or\n' +
'consequential damages, so this exclusion and limitation may not apply to\n' +
'You.\n' +
'\n' +
'8. Litigation\n' +
'---------------\n' +
'\n' +
'Any litigation relating to this License may be brought only in the\n' +
'courts of a jurisdiction where the defendant maintains its principal\n' +
'place of business and such litigation shall be governed by laws of that\n' +
'jurisdiction, without reference to its conflict-of-law provisions.\n' +
'Nothing in this Section shall prevent a party\'s ability to bring\n' +
'cross-claims or counter-claims.\n' +
'\n' +
'9. Miscellaneous\n' +
'------------------\n' +
'\n' +
'This License represents the complete agreement concerning the subject\n' +
'matter hereof. If any provision of this License is held to be\n' +
'unenforceable, such provision shall be reformed only to the extent\n' +
'necessary to make it enforceable. Any law or regulation which provides\n' +
'that the language of a contract shall be construed against the drafter\n' +
'shall not be used to construe this License against a Contributor.\n' +
'\n' +
'10. Versions of the License\n' +
'-----------------------------\n' +
'\n' +
'10.1. New Versions\n' +
'\n' +
'Mozilla Foundation is the license steward. Except as provided in Section\n' +
'10.3, no one other than the license steward has the right to modify or\n' +
'publish new versions of this License. Each version will be given a\n' +
'distinguishing version number.\n' +
'\n' +
'10.2. Effect of New Versions\n' +
'\n' +
'If You receive Covered Software under this License, You may always\n' +
'continue to use it under the terms of the License under which You\n' +
'originally received it. You may choose to apply the terms of any\n' +
'subsequent version, in which case the applicable version number of the\n' +
'License is the version You originally received.\n' +
'\n' +
'10.3. Modified Versions\n' +
'\n' +
'If you create software not governed by this License, and you want to\n' +
'create a new license for such software, you may create and use a\n' +
'modified version of this License if you rename the license and remove\n' +
'any references to the name of the license steward (except to note that\n' +
'such modified license differs from this License).\n' +
'\n' +
'10.4. Distributing Source Code Form that is Incompatible With Secondary\n' +
'Licenses\n' +
'\n' +
'If You choose to distribute Source Code Form that is Incompatible With\n' +
'Secondary Licenses under the terms of this version of the License, the\n' +
'notice described in Exhibit B of this License must be attached.\n' +
'\n' +
'Exhibit A - Source Code Form License Notice\n' +
'---------------------------------------------\n' +
'\n' +
'  This Source Code Form is subject to the terms of the Mozilla Public\n' +
'  License, v. 2.0. If a copy of the MPL was not distributed with this\n' +
'  file, You can obtain one at http://mozilla.org/MPL/2.0/.\n' +
'\n' +
'If it is not possible or desirable to put the notice in a particular\n' +
'file, then You may include the notice in a location (such as a LICENSE\n' +
'file in a relevant directory) where a recipient would be likely to look\n' +
'for such a notice.\n' +
'\n' +
'You may add additional accurate notices of copyright ownership.\n' +
'\n' +
'Exhibit B - "Incompatible With Secondary Licenses" Notice\n' +
'-------------------------------------------------------------\n' +
'\n' +
'  This Source Code Form is "Incompatible With Secondary Licenses", as\n' +
'  defined by the Mozilla Public License, v. 2.0.\n' +
'\n' +
'Copyright (c) [year] [fullname]\n';

  var GPL3 =
'                    GNU GENERAL PUBLIC LICENSE\n' +
'                       Version 3, 29 June 2007\n' +
'\n' +
' Copyright (C) 2007 Free Software Foundation, Inc. <https://fsf.org/>\n' +
' Everyone is permitted to copy and distribute verbatim copies\n' +
' of this license document, but changing it is not allowed.\n' +
'\n' +
'                            Preamble\n' +
'\n' +
'  The GNU General Public License is a free, copyleft license for\n' +
'software and other kinds of works.\n' +
'\n' +
'  The licenses for most software and other practical works are designed\n' +
'to take away your freedom to share and change the works. By contrast,\n' +
'the GNU General Public License is intended to guarantee your freedom to\n' +
'share and change all versions of a program--to make sure it remains free\n' +
'software for all its users. We, the Free Software Foundation, use the\n' +
'GNU General Public License for most of our software; it applies also to\n' +
'any other work released this way by its authors. You can apply it to\n' +
'your programs, too.\n' +
'\n' +
'  When we speak of free software, we are referring to freedom, not\n' +
'price. Our General Public Licenses are designed to make sure that you\n' +
'have the freedom to distribute copies of free software (and charge for\n' +
'them if you wish), that you receive source code or can get it if you\n' +
'want it, that you can change the software or use pieces of it in new\n' +
'free programs, and that you know you can do these things.\n' +
'\n' +
'  To protect your rights, we need to prevent others from denying you\n' +
'these rights or asking you to surrender the rights. Therefore, you have\n' +
'certain responsibilities if you distribute copies of the software, or if\n' +
'you modify it: responsibilities to respect the freedom of others.\n' +
'\n' +
'  For example, if you distribute copies of such a program, whether\n' +
'gratis or for a fee, you must pass on to the recipients the same\n' +
'freedoms that you received. You must make sure that they, too, receive\n' +
'or can get the source code. And you must show them these terms so they\n' +
'know their rights.\n' +
'\n' +
'  Developers that use the GNU GPL protect your rights with two steps:\n' +
'(1) assert copyright on the software, and (2) offer you this License\n' +
'giving you legal permission to copy, distribute and/or modify it.\n' +
'\n' +
'  For the developers\' and authors\' protection, the GPL clearly explains\n' +
'that there is no warranty for this free software. For both users\' and\n' +
'authors\' sake, the GPL requires that modified versions be marked as\n' +
'changed, so that their problems will not be attributed erroneously to\n' +
'authors of previous versions.\n' +
'\n' +
'  Some devices are designed to deny users access to install or run\n' +
'modified versions of the software inside them, although the manufacturer\n' +
'can do so. This is fundamentally incompatible with the aim of protecting\n' +
'users\' freedom to change the software. The systematic pattern of such\n' +
'abuse occurs in the area of products for individuals to use, which is\n' +
'precisely where it is most unacceptable. Therefore, we have designed\n' +
'this version of the GPL to prohibit the practice for those products.\n' +
'\n' +
'  Finally, every program is threatened constantly by software patents.\n' +
'States should not allow patents to restrict development and use of\n' +
'software on general-purpose computers, but in those that do, we wish to\n' +
'avoid the special danger that patents applied to a free program could\n' +
'make it effectively proprietary. To prevent this, the GPL assures that\n' +
'patents cannot be used to render the program non-free.\n' +
'\n' +
'  The precise terms and conditions for copying, distribution and\n' +
'modification follow.\n' +
'\n' +
'                       TERMS AND CONDITIONS\n' +
'\n' +
'  0. Definitions.\n' +
'\n' +
'  "This License" refers to version 3 of the GNU General Public License.\n' +
'\n' +
'  "Copyright" also means copyright-like laws that apply to other kinds of\n' +
'works, such as semiconductor masks.\n' +
'\n' +
'  "The Program" refers to any copyrightable work licensed under this\n' +
'License. Each licensee is addressed as "you". "Licensees" and\n' +
'"recipients" may be individuals or organizations.\n' +
'\n' +
'  To "modify" a work means to copy from or adapt all or part of the work\n' +
'in a fashion requiring copyright permission, other than the making of an\n' +
'exact copy. The resulting work is called a "modified version" of the\n' +
'earlier work or a work "based on" the earlier work.\n' +
'\n' +
'  A "covered work" means either the unmodified Program or a work based\n' +
'on the Program.\n' +
'\n' +
'  To "propagate" a work means to do anything with it that, without\n' +
'permission, would make you directly or secondarily liable for\n' +
'infringement under applicable copyright law, except executing it on a\n' +
'computer or modifying a private copy. Propagation includes copying,\n' +
'distribution (with or without modification), making available to the\n' +
'public, and in some countries other activities as well.\n' +
'\n' +
'  To "convey" a work means any kind of propagation that enables other\n' +
'parties to make or receive copies. Mere interaction with a user through\n' +
'a computer network, with no transfer of a copy, is not conveying.\n' +
'\n' +
'  An interactive user interface displays "Appropriate Legal Notices" to\n' +
'the extent that it includes a convenient and prominently visible feature\n' +
'that (1) displays an appropriate copyright notice, and (2) tells the\n' +
'user that there is no warranty for the work (except to the extent that\n' +
'warranties are provided), that licensees may convey the work under this\n' +
'License, and how to view a copy of this License.\n' +
'\n' +
'  1. Source Code.\n' +
'\n' +
'  The "source code" for a work means the preferred form of the work for\n' +
'making modifications to it. "Object code" means any non-source form of\n' +
'a work.\n' +
'\n' +
'  A "Standard Interface" means an interface that either is an official\n' +
'standard defined by a recognized standards body, or, in the case of\n' +
'interfaces specified for a particular programming language, one that\n' +
'is widely used among developers working in that language.\n' +
'\n' +
'  The "System Libraries" of an executable work include anything, other\n' +
'than the work as a whole, that (a) is included in the normal form of\n' +
'packaging a Major Component, but which is not part of that Major\n' +
'Component, and (b) serves only to enable use of the work with that\n' +
'Major Component, or to implement a Standard Interface for which an\n' +
'implementation is available to the public in source code form.\n' +
'\n' +
'  The "Corresponding Source" for a work in object code form means all\n' +
'the source code needed to generate, install, and (for an executable\n' +
'work) run the object code and to modify the work, including scripts to\n' +
'control those activities.\n' +
'\n' +
'  2. Basic Permissions.\n' +
'\n' +
'  All rights granted under this License are granted for the term of\n' +
'copyright on the Program, and are irrevocable provided the stated\n' +
'conditions are met. This License explicitly affirms your unlimited\n' +
'permission to run the unmodified Program.\n' +
'\n' +
'  You may make, run and propagate covered works that you do not convey,\n' +
'without conditions so long as your license otherwise remains in force.\n' +
'\n' +
'  3. Protecting Users\' Legal Rights From Anti-Circumvention Law.\n' +
'\n' +
'  No covered work shall be deemed part of an effective technological\n' +
'measure under any applicable law fulfilling obligations under article 11\n' +
'of the WIPO copyright treaty adopted on 20 December 1996.\n' +
'\n' +
'  4. Conveying Verbatim Copies.\n' +
'\n' +
'  You may convey verbatim copies of the Program\'s source code as you\n' +
'receive it, in any medium, provided that you conspicuously and\n' +
'appropriately publish on each copy an appropriate copyright notice; keep\n' +
'intact all notices stating that this License applies to the code; keep\n' +
'intact all notices of the absence of any warranty; and give all\n' +
'recipients a copy of this License along with the Program.\n' +
'\n' +
'  5. Conveying Modified Source Versions.\n' +
'\n' +
'  You may convey a work based on the Program in the form of source code\n' +
'under the terms of section 4, provided that you also meet all of these\n' +
'conditions: the work must carry prominent notices stating that you\n' +
'modified it and giving a relevant date; the work must carry prominent\n' +
'notices stating that it is released under this License and any\n' +
'conditions added under section 7; you must license the entire work, as a\n' +
'whole, under this License to anyone who comes into possession of a copy;\n' +
'and if the work has interactive user interfaces, each must display\n' +
'Appropriate Legal Notices.\n' +
'\n' +
'  6. Conveying Non-Source Forms.\n' +
'\n' +
'  You may convey a covered work in object code form under the terms of\n' +
'sections 4 and 5, provided that you also convey the machine-readable\n' +
'Corresponding Source under the terms of this License, in one of several\n' +
'ways described in the full license text (physical medium, written\n' +
'offer, or equivalent network access), and that you accompany it with\n' +
'the Installation Information necessary for User Products.\n' +
'\n' +
'  7. Additional Terms.\n' +
'\n' +
'  Additional permissions may be applied on top of this License; if\n' +
'permitted by the relevant copyright holders, additional permissions\n' +
'that are applicable to the entire Program shall be treated as though\n' +
'they were included in this License. You may place additional\n' +
'permissions on material added by you to a covered work, for which you\n' +
'have or can give appropriate copyright permission.\n' +
'\n' +
'  8. Termination.\n' +
'\n' +
'  You may not propagate or modify a covered work except as expressly\n' +
'provided under this License. Any attempt otherwise to propagate or\n' +
'modify it is void, and will automatically terminate your rights under\n' +
'this License. However, if you cease all violation of this License, then\n' +
'your license from a particular copyright holder is reinstated\n' +
'(a) provisionally, unless and until the copyright holder explicitly and\n' +
'finally terminates your license, and (b) permanently, if the copyright\n' +
'holder fails to notify you of the violation by some reasonable means\n' +
'prior to 60 days after the cessation.\n' +
'\n' +
'  9. Acceptance Not Required for Having Copies.\n' +
'\n' +
'  You are not required to accept this License in order to receive or run\n' +
'a copy of the Program. However, nothing other than this License grants\n' +
'you permission to propagate or modify any covered work. These actions\n' +
'infringe copyright if you do not accept this License.\n' +
'\n' +
'  10. Automatic Licensing of Downstream Recipients.\n' +
'\n' +
'  Each time you convey a covered work, the recipient automatically\n' +
'receives a license from the original licensors, to run, modify and\n' +
'propagate that work, subject to this License. You are not responsible\n' +
'for enforcing compliance by third parties.\n' +
'\n' +
'  11. Patents.\n' +
'\n' +
'  A "contributor" is a copyright holder who authorizes use under this\n' +
'License of the Program or a work on which the Program is based. Each\n' +
'contributor grants you a non-exclusive, worldwide, royalty-free patent\n' +
'license under the contributor\'s essential patent claims, to make, use,\n' +
'sell, offer for sale, import and otherwise run, modify and propagate the\n' +
'contents of its contributor version.\n' +
'\n' +
'  12. No Surrender of Others\' Freedom.\n' +
'\n' +
'  If conditions are imposed on you (whether by court order, agreement or\n' +
'otherwise) that contradict the conditions of this License, they do not\n' +
'excuse you from the conditions of this License. If you cannot convey a\n' +
'covered work so as to satisfy simultaneously your obligations under this\n' +
'License and any other pertinent obligations, then as a consequence you\n' +
'may not convey it at all.\n' +
'\n' +
'  13. Use with the GNU Affero General Public License.\n' +
'\n' +
'  Notwithstanding any other provision of this License, you have\n' +
'permission to link or combine any covered work with a work licensed\n' +
'under version 3 of the GNU Affero General Public License into a single\n' +
'combined work, and to convey the resulting work.\n' +
'\n' +
'  14. Revised Versions of this License.\n' +
'\n' +
'  The Free Software Foundation may publish revised and/or new versions\n' +
'of the GNU General Public License from time to time. Each version is\n' +
'given a distinguishing version number. If the Program specifies that a\n' +
'certain numbered version of the GNU General Public License "or any\n' +
'later version" applies to it, you have the option of following the\n' +
'terms and conditions either of that numbered version or of any later\n' +
'version published by the Free Software Foundation.\n' +
'\n' +
'  15. Disclaimer of Warranty.\n' +
'\n' +
'  THERE IS NO WARRANTY FOR THE PROGRAM, TO THE EXTENT PERMITTED BY\n' +
'APPLICABLE LAW. EXCEPT WHEN OTHERWISE STATED IN WRITING THE COPYRIGHT\n' +
'HOLDERS AND/OR OTHER PARTIES PROVIDE THE PROGRAM "AS IS" WITHOUT\n' +
'WARRANTY OF ANY KIND, EITHER EXPRESSED OR IMPLIED, INCLUDING, BUT NOT\n' +
'LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A\n' +
'PARTICULAR PURPOSE. THE ENTIRE RISK AS TO THE QUALITY AND PERFORMANCE OF\n' +
'THE PROGRAM IS WITH YOU. SHOULD THE PROGRAM PROVE DEFECTIVE, YOU ASSUME\n' +
'THE COST OF ALL NECESSARY SERVICING, REPAIR OR CORRECTION.\n' +
'\n' +
'  16. Limitation of Liability.\n' +
'\n' +
'  IN NO EVENT UNLESS REQUIRED BY APPLICABLE LAW OR AGREED TO IN WRITING\n' +
'WILL ANY COPYRIGHT HOLDER, OR ANY OTHER PARTY WHO MODIFIES AND/OR\n' +
'CONVEYS THE PROGRAM AS PERMITTED ABOVE, BE LIABLE TO YOU FOR DAMAGES,\n' +
'INCLUDING ANY GENERAL, SPECIAL, INCIDENTAL OR CONSEQUENTIAL DAMAGES\n' +
'ARISING OUT OF THE USE OR INABILITY TO USE THE PROGRAM (INCLUDING BUT\n' +
'NOT LIMITED TO LOSS OF DATA OR DATA BEING RENDERED INACCURATE OR LOSSES\n' +
'SUSTAINED BY YOU OR THIRD PARTIES OR A FAILURE OF THE PROGRAM TO\n' +
'OPERATE WITH ANY OTHER PROGRAMS), EVEN IF SUCH HOLDER OR OTHER PARTY HAS\n' +
'BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.\n' +
'\n' +
'  17. Interpretation of Sections 15 and 16.\n' +
'\n' +
'  If the disclaimer of warranty and limitation of liability provided\n' +
'above cannot be given local legal effect according to their terms,\n' +
'reviewing courts shall apply local law that most closely approximates\n' +
'an absolute waiver of all civil liability in connection with the\n' +
'Program, unless a warranty or assumption of liability accompanies a\n' +
'copy of the Program in return for a fee.\n' +
'\n' +
'                     END OF TERMS AND CONDITIONS\n' +
'\n' +
'            How to Apply These Terms to Your New Programs\n' +
'\n' +
'  If you develop a new program, and you want it to be of the greatest\n' +
'possible use to the public, the best way to achieve this is to make it\n' +
'free software which everyone can redistribute and change under these\n' +
'terms.\n' +
'\n' +
'  To do so, attach the following notices to the program. It is safest to\n' +
'attach them to the start of each source file to most effectively state\n' +
'the exclusion of warranty; and each file should have at least the\n' +
'"copyright" line and a pointer to where the full notice is found.\n' +
'\n' +
'    [project]\n' +
'    Copyright (C) [year] [fullname]\n' +
'\n' +
'    This program is free software: you can redistribute it and/or modify\n' +
'    it under the terms of the GNU General Public License as published by\n' +
'    the Free Software Foundation, either version 3 of the License, or\n' +
'    (at your option) any later version.\n' +
'\n' +
'    This program is distributed in the hope that it will be useful,\n' +
'    but WITHOUT ANY WARRANTY; without even the implied warranty of\n' +
'    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the\n' +
'    GNU General Public License for more details.\n' +
'\n' +
'    You should have received a copy of the GNU General Public License\n' +
'    along with this program.  If not, see <https://www.gnu.org/licenses/>.\n' +
'\n' +
'Also add information on how to contact you by electronic and paper mail.\n' +
'\n' +
'  If the program does terminal interaction, make it output a short\n' +
'notice like this when it starts in an interactive mode:\n' +
'\n' +
'    [project]  Copyright (C) [year] [fullname]\n' +
'    This program comes with ABSOLUTELY NO WARRANTY; for details type `show w\'.\n' +
'    This is free software, and you are welcome to redistribute it\n' +
'    under certain conditions; type `show c\' for details.\n' +
'\n' +
'The hypothetical commands `show w\' and `show c\' should show the\n' +
'appropriate parts of the General Public License. Of course, your\n' +
'program\'s commands might be different; for a GUI interface, you would\n' +
'use an "about box".\n' +
'\n' +
'  You should also get your employer (if you work as a programmer) or\n' +
'school, if any, to sign a "copyright disclaimer" for the program, if\n' +
'necessary. For more information on this, and how to apply and follow\n' +
'the GNU GPL, see <https://www.gnu.org/licenses/>.\n' +
'\n' +
'  The GNU General Public License does not permit incorporating your\n' +
'program into proprietary programs. If your program is a subroutine\n' +
'library, you may consider it more useful to permit linking proprietary\n' +
'applications with the library. If this is what you want to do, use the\n' +
'GNU Lesser General Public License instead of this License. But first,\n' +
'please read <https://www.gnu.org/licenses/why-not-lgpl.html>.\n';

  /* =================================================================
     LICENSE METADATA — id, label, permissions/conditions/limitations
     for the comparison grid, and the template text.
     ================================================================= */
  var YES = true, NO = false;

  var LICENSES = [
    {
      id: 'mit',
      name: 'MIT',
      fullName: 'MIT License',
      tagline: 'Short, permissive, the most widely used OSS license.',
      text: MIT,
      permissions: { commercial: YES, modify: YES, distribute: YES, private: YES, patent: NO },
      conditions: { notice: YES, stateChanges: NO, discloseSource: NO, sameLicense: NO },
      limitations: { liability: NO, warranty: NO }
    },
    {
      id: 'apache-2.0',
      name: 'Apache-2.0',
      fullName: 'Apache License 2.0',
      tagline: 'Permissive with an explicit patent grant and change notices.',
      text: APACHE2,
      permissions: { commercial: YES, modify: YES, distribute: YES, private: YES, patent: YES },
      conditions: { notice: YES, stateChanges: YES, discloseSource: NO, sameLicense: NO },
      limitations: { liability: NO, warranty: NO }
    },
    {
      id: 'gpl-3.0',
      name: 'GPL-3.0',
      fullName: 'GNU General Public License v3.0',
      tagline: 'Strong copyleft — derivative works must ship under GPL-3.0 too.',
      text: GPL3,
      permissions: { commercial: YES, modify: YES, distribute: YES, private: YES, patent: YES },
      conditions: { notice: YES, stateChanges: YES, discloseSource: YES, sameLicense: YES },
      limitations: { liability: NO, warranty: NO }
    },
    {
      id: 'bsd-3-clause',
      name: 'BSD-3-Clause',
      fullName: 'BSD 3-Clause "New" License',
      tagline: 'Permissive, like MIT, plus a no-endorsement clause.',
      text: BSD3,
      permissions: { commercial: YES, modify: YES, distribute: YES, private: YES, patent: NO },
      conditions: { notice: YES, stateChanges: NO, discloseSource: NO, sameLicense: NO },
      limitations: { liability: NO, warranty: NO }
    },
    {
      id: 'isc',
      name: 'ISC',
      fullName: 'ISC License',
      tagline: 'Functionally equivalent to MIT, in simplified wording.',
      text: ISC,
      permissions: { commercial: YES, modify: YES, distribute: YES, private: YES, patent: NO },
      conditions: { notice: YES, stateChanges: NO, discloseSource: NO, sameLicense: NO },
      limitations: { liability: NO, warranty: NO }
    },
    {
      id: 'unlicense',
      name: 'Unlicense',
      fullName: 'The Unlicense',
      tagline: 'Public-domain dedication — no conditions at all.',
      text: UNLICENSE,
      permissions: { commercial: YES, modify: YES, distribute: YES, private: YES, patent: NO },
      conditions: { notice: NO, stateChanges: NO, discloseSource: NO, sameLicense: NO },
      limitations: { liability: NO, warranty: NO }
    },
    {
      id: 'mpl-2.0',
      name: 'MPL-2.0',
      fullName: 'Mozilla Public License 2.0',
      tagline: 'File-level (weak) copyleft — modified files stay MPL, rest can differ.',
      text: MPL2,
      permissions: { commercial: YES, modify: YES, distribute: YES, private: YES, patent: YES },
      conditions: { notice: YES, stateChanges: YES, discloseSource: YES, sameLicense: NO },
      limitations: { liability: NO, warranty: NO }
    }
  ];

  /* =================================================================
     PLACEHOLDER SUBSTITUTION
     Each license's own conventional tokens are replaced; unrecognized
     tokens (e.g. Unlicense has none) are simply left untouched.
     ================================================================= */
  function fillTemplate(text, fields) {
    var year = (fields && fields.year) ? String(fields.year) : String(new Date().getFullYear());
    var fullname = (fields && fields.fullname && fields.fullname.trim()) ? fields.fullname.trim() : '[fullname]';
    var project = (fields && fields.project && fields.project.trim()) ? fields.project.trim() : '[project]';

    return text
      .split('[year]').join(year)
      .split('[fullname]').join(fullname)
      .split('[project]').join(project);
  }

  window.LP = {
    LICENSES: LICENSES,
    fillTemplate: fillTemplate,
    byId: function (id) {
      for (var i = 0; i < LICENSES.length; i++) {
        if (LICENSES[i].id === id) return LICENSES[i];
      }
      return null;
    }
  };
})();
