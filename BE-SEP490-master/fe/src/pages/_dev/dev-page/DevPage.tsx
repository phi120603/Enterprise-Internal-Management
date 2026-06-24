import { TextDemo } from "@/components/typography/text";
import { HeadingDemo } from "@/components/typography/heading";
import { CardDemo } from "@/components/ui/card";
import { CalendarDemo } from "@/components/ui/calendar";
import { InputDemo } from "@/components/composite/input";
import { TextareaDemo } from "@/components/ui/textarea";
import { SelectDemo } from "@/components/ui/select";
import { CheckboxDemo } from "@/components/ui/checkbox";
import { RadioDemo } from "@/components/ui/radio";
import { SwitchDemo } from "@/components/ui/switch";
import { LabelDemo } from "@/components/ui/label";
import { ColorBadgeDemo } from "@/components/ui/color-badge";
import { ImageDemo } from "@/components/ui/image";
import { LinkDemo } from "@/components/ui/navigation";
import { FormFieldDemo } from "@/components/composite/form/form-field/FormFieldDemo";
import { FormGroupDemo } from "@/components/composite/form/form-group/FormGroupDemo";
import { AlertDemo } from "@/components/composite/feedback/alert/AlertDemo";
import { MessageDemo } from "@/components/composite/feedback/message/MessageDemo";
import { ModalDemo } from "@/components/composite/feedback/modal/ModalDemo";
import { TableDemo } from "@/components/composite/table";
import { CollapsibleDemo } from "@/components/composite/collapsible";
import { ButtonDemo } from "@/components/composite/button";
import {
  SelectFieldDemo,
  SelectFieldBottomActionDemo,
  AsyncSelectFieldDemo,
  CreatableSelectFieldDemo,
  CreatableAsyncSelectFieldDemo,
} from "@/components/composite/select-field";
import {
  SingleDatePickerDemo,
  PresetDatePickerDemo,
  DateRangePickerDemo,
} from "@/components/composite/date-picker";
import { DateFilterDemo } from "@/components/composite/filter/date-filter/DateFilterDemo";
import { MultiSelectFilterDemo } from "@/components/composite/filter/multi-select-filter/MultiSelectFilterDemo";
import { EnumSelectFilterDemo } from "@/components/composite/filter/enum-select-filter/EnumSelectFilterDemo";
import { SearchFilterDemo } from "@/components/composite/filter/search-filter/SearchFilterDemo";
import { SwitchFilterDemo } from "@/components/composite/filter/switch-filter/SwitchFilterDemo";
import { CheckboxGroupFilterDemo } from "@/components/composite/filter/checkbox-group-filter/CheckboxGroupFilterDemo";
import { NumberRangeFilterDemo } from "@/components/composite/filter/number-range-filter/NumberRangeFilterDemo";
import { SwitchGroupFilterDemo } from "@/components/composite/filter/switch-group-filter/SwitchGroupFilterDemo";
import { CheckboxFilterDemo } from "@/components/composite/filter/checkbox-filter/CheckboxFilterDemo";
import { SearchBarDemo } from "@/components/composite/search-bar";
import { SortableDemo } from "@/components/composite/sortable";
import { CardCarouselDemo } from "@/components/composite/card-carousel";
import { RichTextareaDemo } from "@/components/composite/rich-textarea";
import { RichTextDisplayDemo } from "@/components/composite/rich-text-display";
import { Button } from "@/components/composite/button";
import { ROUTES } from "@/data/config/routing/routes";
import { useNavigate } from "react-router-dom";
import { ScrollTopButton } from "@/components/composite/buttons/scroll-top-button";
import { ScrollBottomButton } from "@/components/composite/buttons/scroll-bottom-button";
import { AccordionDemo } from "@/components/composite/accordion";

export function DevPage() {
  const navigate = useNavigate();

  return (
    <>
      <div>Dev Page</div>

      <ScrollTopButton />
      <ScrollBottomButton />

      <div
        style={{
          display: "grid",
          gap: "8px",
          marginBottom: "16px",
        }}
      >
        <div>System Error Trigger (Dev only)</div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          <Button onClick={() => navigate("/dev/error-trigger/401")}>
            Trigger 401 (ErrorPage)
          </Button>
          <Button onClick={() => navigate("/dev/error-trigger/404")}>
            Trigger 404 (ErrorPage)
          </Button>
          <Button onClick={() => navigate("/dev/error-trigger/500")}>
            Trigger 500 (ErrorPage)
          </Button>
          <Button onClick={() => navigate("/dev/error-trigger/error")}>
            Trigger JS Error (ErrorPage)
          </Button>
          <Button onClick={() => navigate(ROUTES.unauthorized.path)}>
            Open /unauthorized page
          </Button>
          <Button onClick={() => navigate("/dev/does-not-exist")}>
            Open NotFound page
          </Button>
        </div>
      </div>

      <AccordionDemo />

      <RichTextDisplayDemo />

      <RichTextareaDemo />

      <CardCarouselDemo />

      <SortableDemo />

      <ModalDemo />

      <SwitchGroupFilterDemo />

      <CheckboxFilterDemo />

      <NumberRangeFilterDemo />

      <CheckboxGroupFilterDemo />

      <SwitchFilterDemo />

      <SearchBarDemo />

      <SearchFilterDemo />

      <EnumSelectFilterDemo />

      <MultiSelectFilterDemo />

      <DateFilterDemo />

      <DateRangePickerDemo />

      <PresetDatePickerDemo />

      <SingleDatePickerDemo />

      <CalendarDemo />

      <CreatableAsyncSelectFieldDemo />

      <CreatableSelectFieldDemo />

      <AsyncSelectFieldDemo />

      <SelectFieldBottomActionDemo />

      <SelectFieldDemo />

      <CardDemo />

      <CollapsibleDemo />

      <LinkDemo />

      <ImageDemo />

      <HeadingDemo />

      <TableDemo />

      <FormGroupDemo />

      <FormFieldDemo />

      <MessageDemo />

      <AlertDemo />

      <TextDemo />

      <ButtonDemo />

      <InputDemo />

      <TextareaDemo />

      <SelectDemo />

      <CheckboxDemo />

      <RadioDemo />

      <SwitchDemo />

      <ColorBadgeDemo />

      <LabelDemo />
    </>
  );
}
