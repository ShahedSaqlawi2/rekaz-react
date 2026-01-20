import React from "react";
import IMG from "../../assets/IMG-86.svg";
function AboutSection() {
  return (
    <>
      <section className="aboutSection SectionPadding">
        <div className="container">
          <div className="row bs-48 rowGap">
            <div className="col-md-6">
              <img src={IMG} alt="" className="img-fluid" />
            </div>
            <div className="col-md-6">
              <div className="d-flex flex-column gap-4">
                <h1>ركاز المستقبل للتأهيل</h1>
                <p>
                  يهدف ركاز المستقبل للتأهيل الى دعم التوحد وتقديم خدمات لذوي
                  الاحتياجات الخاصة بشكل دقيق ومتقدم. كما نسعى الى تطوير
                  المهارات الحياتية والاجتماعية من خلال برامج تأهيل االطفال في
                  العلاج الوظيفي، العلاج السلوكي ABA، علاج النطق والتخاطب وتأهيل
                  الأهل وتدريبهم. كما يسعى المركز الى تمكين الأفراد وتحقيق
                  اندماجهم في المجتمع بفعالية واستقلالية فردية.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default AboutSection;
