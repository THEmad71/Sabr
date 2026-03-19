import { ArrowLeft, Heart, Calendar } from "lucide-react";
import { Link, useParams } from "react-router";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { EventHeader } from "../components/EventHeader";
import { EventSummaryCards } from "../components/EventSummaryCards";
import { ExpenseBreakdown } from "../components/ExpenseBreakdown";
import { EventPhotoGallery } from "../components/EventPhotoGallery";
import { EventDonationTransparency } from "../components/EventDonationTransparency";
import { EventExpenseProof } from "../components/EventExpenseProof";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

export function EventDetails() {
  const { id } = useParams();

  // Event data - in a real app, this would be fetched based on the id
  const eventData = {
    title: "রমজান দান কর্মসূচি ২০২৫",
    description:
      "গত রমজানে ১০০+ পরিবারের মাঝে খাদ্য সামগ্রী ও আর্থিক সহায়তা প্রদান করা হয়েছে। আলহামদুলিল্লাহ, আপনাদের দানের মাধ্যমে আমরা অসহায় পরিবারগুলোর পাশে দাঁড়াতে পেরেছি এবং তাদের রমজান মাসে খাদ্যের সংস্থান করতে সক্ষম হয়েছি।",
    time: "মার্চ – এপ্রিল ২০২৫",
    location: "ঢাকা, চট্টগ্রাম",
    beneficiaries: "১০০+ পরিবার",
  };

  const summaryData = {
    totalCollection: 30000,
    totalExpense: 30000,
    beneficiaryFamilies: 100,
    volunteers: 25,
  };

  const expenses = [
    { category: "খাদ্য প্যাকেট", amount: 20000 },
    { category: "পরিবহন", amount: 5000 },
    { category: "প্যাকেজিং", amount: 3000 },
    { category: "অন্যান্য", amount: 2000 },
  ];

  const donors = [
    { name: "Abdullah", amount: 1000 },
    { name: "Fatima", amount: 1500 },
    { name: "Hasan", amount: 500 },
    { name: "Anonymous", amount: 200 },
    { name: "Muhammad", amount: 750 },
  ];

  return (
    <div className="min-h-screen">
      <Header />

      <main className="py-12 md:py-16 pt-28">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <div className="mb-6">
            <Link to="/">
              <Button
                variant="ghost"
                className="gap-2 text-muted-foreground hover:text-primary"
              >
                <ArrowLeft className="w-4 h-4" />
                হোম পেজে ফিরুন
              </Button>
            </Link>
          </div>

          {/* Event Header */}
          <div className="mb-12">
            <EventHeader
              title={eventData.title}
              description={eventData.description}
              time={eventData.time}
              location={eventData.location}
              beneficiaries={eventData.beneficiaries}
            />
          </div>

          {/* Event Summary Cards */}
          <div className="mb-12">
            <EventSummaryCards
              totalCollection={summaryData.totalCollection}
              totalExpense={summaryData.totalExpense}
              beneficiaryFamilies={
                summaryData.beneficiaryFamilies
              }
              volunteers={summaryData.volunteers}
            />
          </div>

          {/* Two Column Layout for Expense and Donors */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <ExpenseBreakdown expenses={expenses} />
            <EventDonationTransparency donors={donors} />
          </div>

          {/* Photo Gallery */}
          <div className="mb-12">
            <EventPhotoGallery />
          </div>

          {/* Expense Proof */}
          <div className="mb-12">
            <EventExpenseProof />
          </div>

          {/* Final CTA Section */}
          <Card className="p-8 md:p-12 bg-gradient-to-br from-primary/5 to-secondary/5 border-2 border-primary/20">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
                <Heart className="w-4 h-4 text-primary" />
                <span className="text-sm text-primary">
                  আমাদের সাথে থাকুন
                </span>
              </div>

              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                ভবিষ্যত কার্যক্রমে অংশ নিন
              </h2>

              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                আপনার দান ও সহযোগিতা দিয়ে আমাদের পরবর্তী দাতব্য
                কার্যক্রমে অংশগ্রহণ করুন। একসাথে আমরা আরও বেশি
                মানুষের জীবনে আলো ছড়িয়ে দিতে পারি।
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                  <Heart className="w-4 h-4" />
                  আমাদের সাথে যুক্ত হোন
                </Button>
                <Link to="/">
                  <Button
                    variant="outline"
                    className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground gap-2 w-full"
                  >
                    <Calendar className="w-4 h-4" />
                    চলমান কার্যক্রম দেখুন
                  </Button>
                </Link>
              </div>

              {/* Trust Badge */}
              <div className="mt-8 pt-8 border-t-2 border-border">
                <p className="text-sm text-muted-foreground">
                  আমরা প্রতিটি টাকার হিসাব স্বচ্ছভাবে প্রকাশ করি
                  এবং দানকৃত অর্থ সঠিক জায়গায় ব্যয় করার
                  নিশ্চয়তা দিই।
                </p>
              </div>
            </div>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}